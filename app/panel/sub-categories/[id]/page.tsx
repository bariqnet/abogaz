'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa';
import { format } from "date-fns";

const Page = () => {
  const [blogsList, setBlogsList] = useState<any>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axios.get('https://jivydjymm1.execute-api.us-east-1.amazonaws.com/dev/blogs')
      .then((response) => {
        const data = JSON.parse(response.data.body);
        setBlogsList(data);
        setLoading(false);
      })
      .catch(() => {
        // In a real application, handle the error appropriately
        setLoading(false);
      });
  }, []);

  const filteredBlogs = blogsList.filter((item: any) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return format(date, 'dd.MM.yyyy - H:mm ');
  };

  return (
    <>
      <main className="drawer-content pt-5">
        <div className="flex flex-col w-screen sm:w-full sm:p-10 p-4">
          <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 w-full justify-between my-3">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">Blogs</a>
                <Link href="/panel/blogs/new-blog" className="btn btn-primary btn-sm sm:hidden">
                  <FaPlus />
                </Link>
              </h2>
            </div>
            <div className="space-x-5 sm:flex items-center">
              <label className="input shadow-sm flex items-center gap-2">
                <div className="text-primary">
                  <FaSearch />
                </div>
                <input
                  type="text"
                  className="grow"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </label>
              <Link href="/panel/blogs/new-blog" className="btn btn-primary hidden sm:inline-flex">
                <FaPlus />
              </Link>
            </div>
          </div>

          {loading ? (
            // Loading state
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-2">Loading...</span>
            </div>
          ) : (
            // Loaded state
            <section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Created Date</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBlogs.length > 0 ? (
                      filteredBlogs.map((item: any, index: number) => (
                        <tr key={index}>
                          <td>{item.title}</td>
                          <td>{item.category}</td>
                          <td>{formatDate(item.createdAt)}</td>
                          <td>{item.isActive ? 'Active' : 'Pasif'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center">
                          No blogs found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
};

export default Page;
