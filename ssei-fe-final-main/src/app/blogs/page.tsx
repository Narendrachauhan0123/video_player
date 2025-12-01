"use client";
import React, { useState, useEffect, useCallback,  useRef } from "react";
import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";
import BlogHeroCarousel from "./components/BlogHeroCarousel";
import {
    getBlogs,
    getFeaturedBlogs,
    getBlogCategories,
    BlogFilters as IBlogFilters
} from "api/blog";
import { Blog, Category } from "interfaces/blog";
import BlogFilters from "./components/BlogFilters";
import BlogPagination from "./components/BlogPagination";
import BlogGrid from "./components/BlogGrid";
import { getMarque, INotice } from "api/home";

export default function BlogsPage() {
    const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);
    const [marque, setMarque] = useState<INotice[]>([]);

    // Filter states
    const [filters, setFilters] = useState<IBlogFilters>({
        category: '',
        search: '',
        page: 1,
        pageSize: 9, // Changed from 4 to 9 to match 3x3 grid layout
        sort: 'publishedDate:desc'
    });



    // Load initial data
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setLoading(true);
                const [featuredData, categoriesData, marqueData] = await Promise.all([
                    getFeaturedBlogs(5),
                    getBlogCategories(),
                    getMarque()
                ]);
                setFeaturedBlogs(featuredData);
                setCategories(categoriesData);
                setMarque(marqueData || []);
            } catch (error) {
                console.error('Error loading initial data:', error);
                setFeaturedBlogs([]);
                setCategories([]);
                setMarque([]);
            } finally {
                setLoading(false);
            }
        };

        loadInitialData();
    }, []);

    // Load blogs when filters change
    const loadBlogs = useCallback(async () => {
        try {
            setLoading(true);
            const blogData = await getBlogs(filters);

            if (blogData.data && blogData.data.length > 0) {
                setBlogs(blogData.data);
                setTotalPages(blogData.meta.pagination.pageCount);
            } else {
                setBlogs([]);
                setTotalPages(1);
            }
        } catch (error) {
            console.error('Error loading blogs:', error);
            setBlogs([]);
            setTotalPages(1);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        loadBlogs();
    }, [loadBlogs]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, []);

    // Filter handlers
    const handleCategoryChange = (category: string) => {
        setFilters((prev: IBlogFilters) => ({ ...prev, category, page: 1 }));
    };

    const handleSortChange = (sort: string) => {
        setFilters((prev: IBlogFilters) => ({ ...prev, sort, page: 1 }));
    };

    // Debounced search handler
    const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    
    const handleSearchChange = (search: string) => {
        // Clear existing timeout
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }
        
        // Set new timeout for debounced search
        searchTimeoutRef.current = setTimeout(() => {
            setFilters((prev: IBlogFilters) => ({ ...prev, search, page: 1 }));
        }, 500); // 500ms delay
    };

    const handlePageChange = (page: number) => {
        setFilters((prev: IBlogFilters) => ({ ...prev, page }));
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <main className="bg-gray-50 min-h-screen">
            <HeaderWithMarquee marque={marque} />

            {/* Hero Section with Featured Blogs Carousel */}
            <BlogHeroCarousel blogs={featuredBlogs} />

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
                {/* Filters */}
                <BlogFilters
                    categories={categories}
                    selectedCategory={filters.category || ''}
                    sortBy={filters.sort || 'publishedDate:desc'}
                    searchQuery={filters.search || ''}
                    onCategoryChange={handleCategoryChange}
                    onSortChange={handleSortChange}
                    onSearchChange={handleSearchChange}
                />

                {/* Blog Grid */}
                <BlogGrid blogs={blogs} loading={loading} />

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 md:mt-12">
                        <BlogPagination
                            currentPage={filters.page || 1}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}