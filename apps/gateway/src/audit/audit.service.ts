import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateChapterDto } from 'apps/audit/src/chapter/dto/create-chapter.dto';
import { UpdateChapterDto } from 'apps/audit/src/chapter/dto/update-chapter.dto';
import { Chapter } from 'apps/audit/src/chapter/schemas/chapter.schema';
import { CreateIsoStandardDto } from 'apps/audit/src/iso_standards/dto/create-iso_standard.dto';
import { UpdateIsoStandardDto } from 'apps/audit/src/iso_standards/dto/update-iso_standard.dto';
import { IsoStandard } from 'apps/audit/src/iso_standards/schemas/iso_standard.schema';
import { firstValueFrom } from 'rxjs';
import { CreateArticleDto } from 'apps/audit/src/article/dto/create-article.dto';                                                               
import { UpdateArticleDto } from 'apps/audit/src/article/dto/update-article.dto';
import { Article } from 'apps/audit/src/article/schemas/article.schema';
import { CreateQuestionDto } from 'apps/audit/src/questions/dto/create-question.dto';
import { Question } from 'apps/audit/src/questions/schemas/question.schema';
import { UpdateQuestionDto } from 'apps/audit/src/questions/dto/update-question.dto';


@Injectable()
export class AuditService {
    constructor(@Inject('AUDIT_CLIENT') private auditClient: ClientProxy) {}

    async createIso(createIsoDto: CreateIsoStandardDto): Promise<IsoStandard> {
        console.log('Sending create command with DTO:', createIsoDto);
        return firstValueFrom(this.auditClient.send('iso.create', createIsoDto));
    }

    async findAllStandards(): Promise<IsoStandard[]> {
        return firstValueFrom(this.auditClient.send({ cmd: 'iso.findAll' }, {}));
    }

    async findOneStandard(id: string): Promise<IsoStandard> {
        return firstValueFrom(this.auditClient.send({ cmd: 'iso.findOne' }, { id }));
    }

    async update(id: string, updateIsoStandardDto: UpdateIsoStandardDto): Promise<IsoStandard> {
        return firstValueFrom(this.auditClient.send({ cmd: 'iso.update' }, { id, updateIsoStandardDto }));
    }

    async remove(id: string): Promise<void> {
        console.log('Sending remove command with id:', id);

        return firstValueFrom(this.auditClient.send({ cmd: 'iso.remove' }, { id }));
    }

    async createChapter(createChapterDto: CreateChapterDto){
        return firstValueFrom(this.auditClient.send({ cmd: 'createChapter' }, createChapterDto));
    }

    async findAllChapters() : Promise<Chapter[]> {
        console.log('Sending findAllChapters message');
        return firstValueFrom(this.auditClient.send({ cmd: 'findAllChapters' }, {}));
    }

    async findOneChapter(id: string): Promise<Chapter> {
        return firstValueFrom(this.auditClient.send({ cmd: 'findOneChapter' }, { id }));
    }

    async updateChapter(id: string, updateChapterDto: UpdateChapterDto): Promise<Chapter> {
        return firstValueFrom(
            this.auditClient.send({ cmd: 'updateChapter' }, { id, updateChapterDto })
        );
    }

    async removeChapter(id: string): Promise<void> {
        console.log('Removing chapter with ID:', id);

        return firstValueFrom(this.auditClient.send({ cmd: 'removeChapter' }, id));
    }

    async findChaptersByIsoStandard(standardId: string): Promise<Chapter[]> {
        return firstValueFrom(
            this.auditClient.send({ cmd: 'getChaptersByStandard' },  {standardId} )
        );
    }
    async createArticle(createArticleDto: CreateArticleDto) {
        return firstValueFrom(this.auditClient.send({ cmd: 'createArticle' }, createArticleDto));
    }
    async findAllArticles(): Promise<Article[]> {
        console.log('Sending findAll request'); 
        try {
          const result = await firstValueFrom(
            this.auditClient.send({ cmd: 'findAllArticles' }, {})
          );
          console.log('Received result', result);
          return result;
        } catch (err) {
          console.error('Error in findAllArticles', err);
          throw err;
        }
      }

async findOneArticle(id: string): Promise<Article> {
    return firstValueFrom(this.auditClient.send({ cmd: 'findOneArticle' }, { id }));
}

async updateArticle(id: string, updateArticleDto: UpdateArticleDto): Promise<Article> {
    return firstValueFrom(
        this.auditClient.send({ cmd: 'updateArticle' }, { id, updateArticleDto })
    );
}

async removeArticle(id: string): Promise<void> {
    return firstValueFrom(this.auditClient.send({ cmd: 'removeArticle' }, id ));
}

async findArticlesByChapter(chapterId: string): Promise<Article[]> {
    return firstValueFrom(
        this.auditClient.send({ cmd: 'getArticlesByChapter' }, { chapterId })
    );
}

// Questions

async createQuestion(createQuestionDto: CreateQuestionDto): Promise<Question> {
    console.log('Sending createQuestion command with DTO:', createQuestionDto);
    return firstValueFrom(this.auditClient.send({ cmd: 'createQuestion' }, createQuestionDto));
}

async findAllQuestions(): Promise<Question[]> {
    console.log('Sending findAll request'); 
    try {
      const result = await firstValueFrom(
        this.auditClient.send({ cmd: 'findAllQuestions' }, {})
      );
      console.log('Received result', result);
      return result;
    } catch (err) {
      console.error('Error in findAllQuestions', err);
      throw err;
    }
  }

async findOneQuestion(id: string): Promise<Question> {
return firstValueFrom(this.auditClient.send({ cmd: 'findOneQuestion' }, { id }));
}

async updateQuestion(id: string, updateQuestionDto: UpdateQuestionDto): Promise<Question> {
return firstValueFrom(
    this.auditClient.send({ cmd: 'updateQuestion' }, { id, updateQuestionDto })
);
}

async removeQuestion(id: string): Promise<void> {
return firstValueFrom(this.auditClient.send({ cmd: 'removeQuestion' }, id ));
}

async findQuestionsByArticle(articleId: string): Promise<Question[]> {
    return firstValueFrom(
        this.auditClient.send({ cmd: 'getQuestionsByArticle' }, { articleId })
    );
}


async createComment(createCommentDto: any): Promise<any> {
    console.log('Sending createComment command with DTO:', createCommentDto);
    return firstValueFrom(this.auditClient.send({ cmd: 'createComment' }, createCommentDto));   
}

async findAllComments(): Promise<any[]> {
    console.log('Sending findAllComments request');
    return firstValueFrom(this.auditClient.send({ cmd: 'findAllComments' }, {}));
}
async findOneComment(id: string): Promise<any> {
    return firstValueFrom(this.auditClient.send({ cmd: 'findOneComment' }, { id }));
}
async updateComment(id: string, updateCommentDto: any): Promise<any> {
    return firstValueFrom(
        this.auditClient.send({ cmd: 'updateComment' }, { id, updateCommentDto })
    );
}

async removeComment(id: string): Promise<void> {
    return firstValueFrom(this.auditClient.send({ cmd: 'removeComment' }, id ));
}
}