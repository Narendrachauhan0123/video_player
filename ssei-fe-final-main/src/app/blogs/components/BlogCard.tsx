import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Blog } from '../../../interfaces/blog';

interface BlogCardProps {
  blog: Blog;
  variant?: 'default' | 'featured' | 'compact';
}

export default function BlogCard({ blog, variant = 'default' }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (variant === 'compact') {
    return (
<article className="cursor-pointer bg-[#F8FAFC] rounded-2xl border border-[#CCCCCC] hover:shadow-lg transition-shadow duration-300 overflow-hidden max-md:flex max-md:items-center max-md:justify-around max-md:p-2 max-w-6xl mx-auto bg-black">
        <div className="flex gap-4 p-4">
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image
              src={blog.cover?.url || '/images/banner.png'}
              alt={blog.cover?.alternativeText || blog.title}
              fill
              className="object-cover rounded-lg"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                {blog.category?.name || 'Blog'}
              </span>
            </div>

            <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
              <Link href={`/blogs/${blog.slug}`} className="hover:text-blue-600 transition-colors">
                {blog.title}
              </Link>
            </h3>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>{formatDate(blog.publishedDate)}</span>
              <span>•</span>
              <span>{blog.readTime} min read</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="bg-[#F8FAFC] rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="relative h-64">
          <Image
            src={blog.cover?.url || '/images/banner.png'}
            alt={blog.cover?.alternativeText || blog.title}
            fill
            className="object-cover"
          />
          {blog.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </span>
            </div>
          )}
          <div className="absolute top-4 right-4">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              {blog.category?.name || 'Blog'}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
            <Link href={`/blogs/${blog.slug}`} className="hover:text-blue-600 transition-colors">
              {blog.title}
            </Link>
          </h2>

          <p className="text-gray-600 mb-4 line-clamp-3">
            {blog.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {blog.author?.avatar && (
                <div className="relative w-8 h-8">
                  <Image
                    src={blog.author.avatar.url}
                    alt={blog.author.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {blog.author?.name || 'SSEI Team'}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{formatDate(blog.publishedDate)}</span>
                  <span>•</span>
                  <span>{blog.readTime} min read</span>
                </div>
              </div>
            </div>

            <Link
              href={`/blogs/${blog.slug}`}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              Read More →
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Default variant
  return (
    <article className="cursor-pointer bg-[#F8FAFC] rounded-2xl border border-[#CCCCCC] hover:shadow-lg transition-shadow duration-300 overflow-hidden max-md:flex max-md:items-center max-md:justify-around max-md:p-2 max-w-sm">
    <div className="relative h-48 w-full max-md:h-28 max-md:w-[40%]">
  <Image
    src={blog.cover?.url || '/images/banner.png'}
    alt={blog.cover?.alternativeText || blog.title}
    fill
    className="object-contain rounded-xl"
  />
</div>


      <div className="p-5 max-md:p-0 max-md:w-[50%]">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 max-md:mb-2 max-md:text-sm">
          <Link href={`/blogs/${blog.slug}`} className="hover:text-blue-600 transition-colors">
            {blog.title}
          </Link>
        </h3>

        <p className="text-gray-600 text-sm mb-4 max-md:mb-0 max-md:text-xs line-clamp-2">
          {blog.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>{blog?.publishedDate
              ? new Date(blog?.publishedDate).toLocaleDateString('en-US', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              }) + ' | ' + new Date(blog?.publishedDate).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              })
              : "Date not available"
            }</span>
          </div>

        </div>

      </div>
    </article>
  );
}