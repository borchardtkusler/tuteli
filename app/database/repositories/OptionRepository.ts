import { BaseRepository } from './BaseRepository';
import { options } from '../schema';
import { Option, CreateOptionData, UpdateOptionData } from '../models/Option';

export class OptionRepository extends BaseRepository<Option, CreateOptionData, UpdateOptionData> {
  protected table = options;

  /**
   * return options by question id
   * @param questionId
   * @returns 
   */
  async findByQuestionId(questionId: string): Promise<Option[]> {
    return this.findMany({ questionId } as Partial<Option>);
  }
}
