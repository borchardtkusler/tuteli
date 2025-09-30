import { db } from '../index';
import { eq, and } from 'drizzle-orm';

/**
 * generate simple id with prefix
 * @param prefix
 * @returns
 */
const generateId = (prefix: string = 'id') => {
	const timestamp = Date.now();
	const random = Math.floor(Math.random() * 10000);
	return `${prefix}-${timestamp}-${random}`;
};

export abstract class BaseRepository<
	T extends Record<string, any>,
	CreateData = any,
	UpdateData = any,
> {
	protected abstract table: any;

	/**
	 * create new record
	 * @param data
	 * @returns
	 */
	async create(data: CreateData): Promise<T> {
		const createData = data as CreateData & { id?: string };

		const dataToInsert = {
			...createData,
			...(!createData.id && { id: generateId() }),
		};

		const result = await db.insert(this.table).values(dataToInsert).returning();

		return (result as T[])[0];
	}

	/**
	 * find record by id
	 * @param id
	 * @returns
	 */
	async findById(id: string): Promise<T | null> {
		const results = await db.select().from(this.table).where(eq(this.table.id, id));

		return results.length > 0 ? (results[0] as T) : null;
	}

	/**
	 * find all records
	 * @returns
	 */
	async findAll(): Promise<T[]> {
		const results = await db.select().from(this.table);
		return results as T[];
	}

	/**
	 * update record by id
	 * @param id
	 * @param data
	 * @returns
	 */
	async update(id: string, data: UpdateData): Promise<T | null> {
		const results = await db
			.update(this.table)
			.set(data as any)
			.where(eq(this.table.id, id))
			.returning();

		return Array.isArray(results) && results.length > 0 ? (results[0] as T) : null;
	}

	/**
	 * delete record by id
	 * @param id
	 * @returns
	 */
	async delete(id: string): Promise<boolean> {
		const result = await db.delete(this.table).where(eq(this.table.id, id));

		return (result as any).changes > 0;
	}

	/**
	 * find records by conditions
	 * @param conditions
	 * @returns
	 */
	async findMany(conditions: Partial<T>): Promise<T[]> {
		const whereConditions = Object.entries(conditions)
			.filter(([_, value]) => value !== undefined)
			.map(([key, value]) => eq(this.table[key], value));

		if (whereConditions.length === 0) {
			return this.findAll();
		}

		const results = await db
			.select()
			.from(this.table)
			.where(and(...whereConditions));

		return results as T[];
	}

	/**
	 * Delete all records from the table (DANGER!)
	 */
	async deleteAll(): Promise<void> {
		await db.delete(this.table);
	}

	/**
	 * Delete records by condition
	 */
	async deleteWhere(conditions: Partial<T>): Promise<number> {
		const whereConditions = Object.entries(conditions)
			.filter(([_, value]) => value !== undefined)
			.map(([key, value]) => eq(this.table[key], value));

		if (whereConditions.length === 0) {
			throw new Error(
				'Cannot delete without conditions. Use deleteAll() if you want to delete everything.'
			);
		}

		const result = await db.delete(this.table).where(and(...whereConditions));

		return result.changes || 0;
	}
}
