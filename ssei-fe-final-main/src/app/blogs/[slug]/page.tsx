"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Blog } from '../../../interfaces/blog';
import { getBlogBySlug, getBlogs } from '../../../api/blog';
import HeaderWithMarquee from '@components/nav-marque';
import Footer from '@components/footer';
import { getMarque, INotice } from 'api/home';

interface BlogDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [similarBlogs, setSimilarBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [marque, setMarque] = useState<INotice[]>([]);

  useEffect(() => {
    const fetchMarque = async () => {
      try {
        const marqueData = await getMarque();
        setMarque(marqueData || []);
      } catch (error) {
        console.error('Error fetching marquee:', error);
        setMarque([]);
      }
    };
    fetchMarque();
  }, []);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        setLoading(true);
        
        // Await the params promise to get the slug
        const { slug } = await params;
        
        // Fetch the specific blog by slug
        const blogData = await getBlogBySlug(slug);
        
        if (blogData) {
          setBlog(blogData);
          
          // Fetch similar blogs from the same category
          try {
            const similarBlogsData = await getBlogs({
              category: blogData.category.slug,
              page: 1,
              pageSize: 5,
              sort: 'publishedDate:desc'
            });
            
            // Filter out the current blog and get up to 5 similar ones
            const filteredSimilarBlogs = similarBlogsData.data
              .filter(b => b.slug !== slug)
              .slice(0, 5);
            
            setSimilarBlogs(filteredSimilarBlogs);
          } catch (error) {
            console.error('Error fetching similar blogs:', error);
          }
        } 
      } catch (error) {
        console.error('Error loading blog:', error);
        // Fallback will be handled by the API function [[memory:7181594]]
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you&apos;re looking for doesn&apos;t exist or has been moved.</p>
          <Link href="/blogs" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-7xl mx-auto">
      <HeaderWithMarquee marque={marque} />
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Hero Banner */}
            <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl md:rounded-2xl overflow-hidden mb-6 md:mb-8">
              <div className="relative h-48 md:h-80 lg:h-96">
                {blog.cover && (
                  <Image
                    src={blog.cover.url}
                    alt={blog.cover.alternativeText || blog.title}
                    fill
                    className="object-cover "
                  />
                )}
              </div>
            </div>

            {/* Article Title */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight px-2 md:px-0">
              {blog.title}
            </h1>

            {/* Author & Meta Information */}
            <div className="flex flex-wrap items-center gap-3 mb-6 md:mb-8 px-2 md:px-0 pb-6 border-b border-gray-200 text-sm text-gray-600">
              {blog.author?.name && (
                <>
                  <span>Written by <span className="font-medium text-gray-900">{blog.author.name}</span></span>
                  <span className="text-gray-400">•</span>
                </>
              )}
              <span>{formatDate(blog.publishedDate)}</span>
              <span className="text-gray-400">•</span>
              <span>{blog.readTime} min read</span>
              {blog.category && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                    {blog.category.name}
                  </span>
                </>
              )}
            </div>

            {/* Article Content */}
            <div className="prose prose-sm md:prose-base lg:prose-lg max-w-none px-2 md:px-0">
              <div 
                className="text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>

          
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 lg:sticky lg:top-8">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">Similar Blogs</h3>
              
              <div className="space-y-3 md:space-y-4">
                {similarBlogs.map((similarBlog) => (
                  <div key={similarBlog.id} className="border-b border-gray-200 pb-3 md:pb-1 last:border-b-0">
                    <Link 
                      href={`/blogs/${similarBlog.slug}`}
                      className="block hover:bg-gray-50 p-2 md:p-3 rounded-lg transition-colors"
                    >
                      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors text-sm md:text-base">
                        {similarBlog.title}
                      </h4>
                      <div className="text-xs md:text-sm text-gray-500">
                        {formatDate(similarBlog.publishedDate)} | {formatTime(similarBlog.publishedDate)}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}