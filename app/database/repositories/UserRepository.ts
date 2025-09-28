import { BaseRepository } from './BaseRepository';
import { users, folders } from '../schema';
import { eq } from 'drizzle-orm';
import { db } from '../index';
import { User, CreateUserData, UpdateUserData } from '../models/User';

export class UserRepository extends BaseRepository<User, CreateUserData, UpdateUserData> {
	protected table = users;

	/**
	 * Service for create user
	 * @param data - data for create user
	 * @returns  - created user
	 */
	async create(data: CreateUserData): Promise<User> {
		const difficultiesJson = data.difficulties
			? JSON.stringify(data.difficulties)
			: '[]';

		const dbUser = await db
			.insert(users)
			.values({
				id: data.id, // ID fornecido pelo backend
				name: data.name,
				learningStyle: data.learningStyle,
				difficulties: difficultiesJson,
			})
			.returning();

		// Create default folder for the user
		await db.insert(folders).values({
			id: crypto.randomUUID(),
			name: 'default',
			color: '#6366f1', // A nice default color
			userId: dbUser[0].id,
		});

		console.log('🔧 Usuário inserido no DB:', dbUser[0]);
		const createdUser = await this.findById(dbUser[0].id);
		console.log('🔧 Usuário encontrado após criação:', createdUser);

		if (!createdUser) {
			throw new Error(`Falha ao criar usuário com ID: ${dbUser[0].id}`);
		}

		return createdUser;
	}

	/**
	 * service for return user by id
	 * @param id - user id
	 * @returns - user with difficulties
	 */
	async findById(id: string): Promise<User | null> {
		const dbResult = await db.select().from(users).where(eq(users.id, id)).limit(1);
		if (dbResult.length === 0) return null;

		const userData = dbResult[0];
		const difficulties = userData.difficulties ? JSON.parse(userData.difficulties) : [];

		return {
			id: userData.id,
			name: userData.name,
			learningStyle: userData.learningStyle,
			difficulties,
		} as User;
	}

	/**
	 * return what will be the only user in the database
	 * @returns
	 */
	async GetUnicUser(): Promise<User | null> {
		const dbResult = await db.select().from(users).limit(1);

		if (dbResult.length === 0) {
			return null;
		}

		return this.findById(dbResult[0].id);
	}

	/**
	 * update user data
	 * @param id
	 * @param data
	 * @returns
	 */
	async updateUser(id: string, data: UpdateUserData): Promise<User | null> {
		const updateData: any = {};

		if (data.name !== undefined) updateData.name = data.name;
		if (data.learningStyle !== undefined) updateData.learningStyle = data.learningStyle;
		if (data.difficulties !== undefined) {
			updateData.difficulties = JSON.stringify(data.difficulties);
		}

		await db.update(users).set(updateData).where(eq(users.id, id));

		return this.findById(id);
	}
}
