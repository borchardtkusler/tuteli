import { BaseRepository } from './BaseRepository';
import { questions } from '../schema';
import { Question, CreateQuestionData, UpdateQuestionData } from '../models/Question';

export class QuestionRepository extends BaseRepository<Question, CreateQuestionData, UpdateQuestionData> {
  protected table = questions;

  /**
   * return questions by quiz id
   * @param quizId 
   * @returns 
   */
  async findByQuizId(quizId: string): Promise<Question[]> {
    return this.findMany({ quizId } as Partial<Question>);
  }
}
