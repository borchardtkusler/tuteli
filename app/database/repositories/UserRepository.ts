import { BaseRepository } from './BaseRepository';
import { users, difficultyToUser } from '../schema';
import { eq, and } from 'drizzle-orm';
import { db } from '../index';
import { User, CreateUserData, UpdateUserData} from '../models/User';

export class UserRepository extends BaseRepository<User, CreateUserData, UpdateUserData> {
  protected table = users;

  /**
   * Service for create user
   * @param data - data for create user
   * @returns  - created user
   */
  async create(data: CreateUserData): Promise<User> {
    const user = await super.create({
      name: data.name,
      learningStyle: data.learningStyle,
    });

    if (data.difficultyIds && data.difficultyIds.length > 0) {
      await this.addDifficultiesToUser(user.id, data.difficultyIds);
    }

    return this.findById(user.id) as Promise<User>;
  }

  /**
   * service for return user by id
   * @param id - user id
   * @returns - user with difficulties
   */
  async findById(id: string): Promise<User | null> {
    const user = await super.findById(id);
    if (!user) return null;

    const difficulties = await db
      .select({ id: difficultyToUser.difficultyId })
      .from(difficultyToUser)
      .where(eq(difficultyToUser.userId, id));

    return {
      ...user,
      difficulties: difficulties.map(d => d.id),
    } as User;
  }

  /**
   * return what will be the only user in the database 
   * @returns 
   */
  async GetUnicUser(): Promise<User | null> {
    const user = await db.select().from(users).limit(1);
    
    if (user.length === 0) {
      return null;
    }

    return this.findById(user[0].id);
  } 


  /**
   * private method to add difficulties to user model
   * @param userId 
   * @param difficultyIds 
   */
  private async addDifficultiesToUser(userId: string, difficultyIds: string[]): Promise<void> {
    const values = difficultyIds.map(difficultyId => ({
      userId,
      difficultyId,
    }));

    await db.insert(difficultyToUser).values(values);
  }

  /**
   * update user data
   * @param id 
   * @param data 
   * @returns 
   */
  async updateUser(id: string, data: UpdateUserData): Promise<User | null> {
     const userData = {
      name: data.name,
      learningStyle: data.learningStyle,
    };

    const updatedUser = await this.update(id, userData);
    if (!updatedUser) return null;

    if (data.difficultyIds !== undefined) {
      await db.delete(difficultyToUser).where(eq(difficultyToUser.userId, id));
      
      if (data.difficultyIds.length > 0) {
        await this.addDifficultiesToUser(id, data.difficultyIds);
      }
    }

    return this.findById(id);
  }

}
