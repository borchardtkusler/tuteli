import { BaseRepository } from './BaseRepository';
import { quizzes, questions, options } from '../schema';
import { Quiz, CreateQuizData, UpdateQuizData} from '../models/Quiz';
import { eq } from 'drizzle-orm';
import { db } from '../index';

export class QuizRepository extends BaseRepository<Quiz, CreateQuizData, UpdateQuizData> {
  protected table = quizzes;

  /**
   * return quizzes by chat id
   * @param chatId 
   * @returns 
   */
  async findByChatId(chatId: string): Promise<Quiz[]> {
    return this.findMany({ chatId } as Partial<Quiz>);
  }

  /**
   * return quizzes by title
   * @param title 
   * @returns 
   */
  async findByTitle(title: string): Promise<Quiz[]> {
    return this.findMany({ title } as Partial<Quiz>);
  }

  /**
   * Find quiz by ID with all questions and options
   * @param id 
   * @returns Complete Quiz with questions and options
   */
  async findByIdComplete(id: string): Promise<Quiz | null> {
    try {
      const quiz = await this.findById(id);
      if (!quiz) return null;

      const quizQuestions = await db
        .select()
        .from(questions)
        .where(eq(questions.quizId, id));

      const questionsWithOptions = await Promise.all(
        quizQuestions.map(async (question) => {
          const questionOptions = await db
            .select()
            .from(options)
            .where(eq(options.questionId, question.id));
          
          return {
            ...question,
            options: questionOptions
          };
        })
      );

      return {
        ...quiz,
        questions: questionsWithOptions
      } as Quiz;
    } catch (error) {
      console.error('Error fetching complete quiz:', error);
      return null;
    }
  }

  /**
   * Find all quizzes by chat ID with complete data
   * @param chatId 
   * @returns Complete Quizzes with questions and options
   */
  async findByChatIdComplete(chatId: string): Promise<Quiz[]> {
    try {
      const chatQuizzes = await this.findByChatId(chatId);
      
      const completeQuizzes = await Promise.all(
        chatQuizzes.map(async (quiz) => {
          return await this.findByIdComplete(quiz.id) || quiz;
        })
      );

      return completeQuizzes.filter(Boolean);
    } catch (error) {
      console.error('Error fetching complete quizzes:', error);
      return [];
    }
  }
}
