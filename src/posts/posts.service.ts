import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './interface/post.interface';

@Injectable()
export class PostsService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'Learning Angular',
      content: 'Basics of Angular framework and components',
      authorName: 'Michael Scott',
      createdAt: new Date('2026-03-01T10:00:00'),
    },
    {
      id: 2,
      title: 'Node.js Guide',
      content: 'Introduction to backend development with Node.js',
      authorName: 'Pam Beesly',
      createdAt: new Date('2026-03-02T11:30:00'),
    },
    {
      id: 3,
      title: 'Tech Trends',
      content: 'Latest trends in technology',
      authorName: 'Alice Smith',
      createdAt: new Date(),
    },
    {
      id: 4,
      title: 'Travel Guide',
      content: 'Top places to visit in 2026',
      authorName: 'Bob Johnson',
      createdAt: new Date(),
    },
    {
      id: 5,
      title: 'Healthy Living',
      content: 'Tips for a healthy lifestyle',
      authorName: 'Charlie Brown',
      createdAt: new Date(),
    },
    {
      id: 6,
      title: 'Finance Basics',
      content: 'Understanding personal finance',
      authorName: 'Diana Prince',
      createdAt: new Date(),
    },
    {
      id: 7,
      title: 'Programming 101',
      content: 'Getting started with coding',
      authorName: 'Ethan Hunt',
      createdAt: new Date(),
    },
    {
      id: 8,
      title: 'Food Recipes',
      content: 'Delicious recipes to try at home',
      authorName: 'Fiona Gallagher',
      createdAt: new Date(),
    },
    {
      id: 9,
      title: 'Fitness Guide',
      content: 'Workout routines for beginners',
      authorName: 'George Miller',
      createdAt: new Date(),
    },
    {
      id: 10,
      title: 'Book Review',
      content: 'Review of a popular novel',
      authorName: 'Hannah Lee',
      createdAt: new Date(),
    },
  ];

  findAll(): Post[] {
    return this.posts;
  }

  findById(postId: number): Post {
    const post = this.posts.find((post) => post.id === postId);
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }
    return post;
  }

  create(reatePostData: Omit<Post, 'id' | 'createdAt'>): Post {
    const newPost: Post = {
      id: this.posts.length + 1,
      title: reatePostData.title,
      content: reatePostData.content,
      authorName: reatePostData.authorName,
      createdAt: new Date(),
    };
    this.posts.push(newPost);
    return newPost;
  }

  update(
    postId: number,
    updatePostData: Partial<Omit<Post, 'id' | 'createdAt'>>,
  ): Post {
    const postIndex = this.posts.findIndex((post) => post.id === postId);
    if (postIndex === -1) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }

    this.posts[postIndex] = {
      ...this.posts[postIndex], // ensure existing post data is preserved
      ...updatePostData,
      updatedAt: new Date(),
    };

    return this.posts[postIndex];
  }

  deletePost(postId: number) {
    try {
      const postToDelete = this.posts.find((post) => post.id == postId);
      // console.log();

      if (!postToDelete) {
        throw new NotFoundException(`Post with ID-${postId} is not found`);
      }
      // this.posts[...this.posts.filter((post) => post.id !== postId)]
      return { message: `Post with ID ${postId} deleted successfully` };
    } catch (error) {
      console.log('error', error);
    }
  }
}
