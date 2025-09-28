import { BaseRepository } from './BaseRepository';
import { parsedDocuments } from '../schema';
import {
	CreateParsedDocumentData,
	ParsedDocument,
	UpdateParsedDocumentData,
} from '../models/ParsedDocument';

export class ParsedDocumentRepository extends BaseRepository<
	ParsedDocument,
	CreateParsedDocumentData,
	UpdateParsedDocumentData
> {
	protected table = parsedDocuments;

	/**
	 * Find parsed documents by chat ID.
	 * @param chatId
	 * @returns
	 */
	async findByChatId(chatId: string): Promise<ParsedDocument[]> {
		return this.findMany({ chatId } as Partial<ParsedDocument>);
	}
}
