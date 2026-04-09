import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { Post as PostInterface } from './interface/post.interface';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get()
  findAll(@Query('query') query?: string): PostInterface[] {
    const extractAllPosts = this.postService.findAll();
    if (query) {
      return extractAllPosts.filter((post) =>
        post.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
      );
    }
    return extractAllPosts;
  }

  @Get(':postId')
  findById(@Param('postId', ParseIntPipe) postId: number): any {
    return this.postService.findById(postId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createPostData: Omit<PostInterface, 'id' | 'createdAt'>) {
    return this.postService.create(createPostData);
  }

  @Put(':postId')
  update(
    @Param('postId', ParseIntPipe) postId: number,
    @Body() updatePostData: Partial<Omit<PostInterface, 'id' | 'createdAt'>>,
  ) {
    return this.postService.update(postId, updatePostData);
  }

  @Delete(':postId')
  deletePost(@Param('postId', ParseIntPipe) postId: number) {
    return this.postService.deletePost(postId);
  }
}
