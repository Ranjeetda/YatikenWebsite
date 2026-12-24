"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoveRight, User, Calendar } from "lucide-react";

let Section1 = (e) => {
    let { image: t, author: a, date: l, title: i, desc: d, slug: c } = e;
    return (
      <div className="bg-white rounded-lg  shadow-lg shadow-[#faebd7] w-[300px]">
        <div className="relative h-48 w-full">
          <Image src={t || "/placeholder.svg"} alt={i} fill={!0} className="object-cover rounded-t-lg" />
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between gap-6 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <User size={16} />
              <span>{a}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>{l}</span>
            </div>
          </div>
          <h2 className="text-xl font-bold mb-3 text-black">{i}</h2>
          <Link
            href={{
              pathname: "/blogs/".concat(c),
              query: {
                slug: c,
              },
            }}
            className="flex"
          >
            <p className="text-gray-700 mb-4">
              {d}
              <span className="text-blue-600 hover:text-blue-800">read more</span>
            </p>
          </Link>
        </div>
      </div>
    );
  },
  x = [
    {
      image: "/blogs/blog1.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-1",
    },
    {
      image: "/blogs/blog2.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-2",
    },
    {
      image: "/blogs/blog3.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-3",
    },
  ],
  g = [
    {
      image: "/blogs/blog4.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-1",
    },
    {
      image: "/blogs/blog5.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-2",
    },
    {
      image: "/blogs/blog6.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-3",
    },
    {
      image: "/blogs/blog7.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-4",
    },
    {
      image: "/blogs/blog8.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-5",
    },
    {
      image: "/blogs/blog9.png",
      author: "Daniel Dignan",
      date: "JULY 8, 2024",
      title: "Blog Title",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra pharetra ac erat commodo non leo eget gravida viverra. Pharetra pharetra...",
      slug: "blog-post-6",
    },
  ];
let BlogsPage = () => {
  let e = useRouter();
  return (
    <div className="flex flex-col w-full bg-black text-white px-4 sm:px-10 md:px-20 lg:px-40 pb-10 md:pb-20 mt-2">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 border-2 border-gray-400 rounded-xl py-6 mt-20 md:mt-40">
        <div className="flex flex-col gap-5 px-6 md:px-16 pt-8 text-center lg:text-left w-full lg:w-1/2">
          <p className="text-sm sm:text-base font-poppins">Featured Post</p>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">How AI will</h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Change the Future</h2>
          </div>
          <p className="text-sm sm:text-base pt-4 md:pt-8 max-w-full lg:max-w-[450px] mx-auto lg:mx-0">
            The future of AI will see home robots having enhanced intelligence, increased capabilities, and becoming
            more personal and possibly cute. For example, home robots will overcome navigation, direction
          </p>
          <div className="mt-2 mb-4 flex justify-center lg:justify-start">
            <button
              onClick={() => e.push("/blogs/1")}
              className="w-auto mt-4 md:mt-8 flex gap-2 text-base md:text-xl font-medium items-center bg-[#0D1B61] text-secondary py-2 md:py-4 px-4 md:px-6 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              {"Get Started "}
              <MoveRight className="animate-bounce-right" />
            </button>
          </div>
        </div>
        <div className="px-4 md:px-6 w-full lg:w-1/2 flex justify-center">
          <Image src="/blogs/blogBanner.svg" width={520} height={520} alt="Blog Banner" className="max-w-full h-auto" />
        </div>
      </div>
      <div className="mb-20 md:mb-40">
        <div className="flex flex-col md:flex-row items-center justify-between pt-20 md:pt-40 px-4 md:px-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-0">
            <span className="text-primary">Recent</span>
            {" Posts"}
          </h2>
          <button
            onClick={() => e.push("/blogs/1")}
            className="flex gap-2 text-sm sm:text-base font-medium items-center bg-[#ABD55A] text-black py-2.5 px-6 rounded-full hover:bg-white transition-all duration-300"
          >
            {"View All "}
            <MoveRight size={20} />
          </button>
        </div>
        <div className="relative mb-40 mt-10 md:mt-16">
          <Image
            src="/blogs/recent-post-banner.svg"
            width={520}
            height={520}
            alt="Blog"
            className="rounded-xl w-full"
          />
          <div className="bg-white w-full md:w-[800px] p-4 md:p-6 rounded-xl md:absolute md:right-0 md:-bottom-40">
            <p className="flex gap-4 items-center text-sm font-poppins text-black">
              DEVELOPMENT<span className="text-gray-500 text-xs">05 MARCH 2025</span>
            </p>
            <h2 className="text-xl md:text-3xl font-bold mt-4 md:mt-8 text-black">
              How to make a Game look more attractive with New VR & AI Technology
            </h2>
            <p className="mt-2 md:mt-4 text-sm font-poppins text-black">
              Google has been investing in AI for many years and bringing its benefits to individuals, businesses and
              communities...
            </p>
            <button className="mt-4 mb-2 text-center flex items-center justify-center gap-2 bg-transparent border border-[#0D1B61] text-sm font-semibold text-[#0D1B61] py-2 px-4 rounded-xl hover:bg-[#0D1B61] hover:text-white transition">
              Read More
            </button>
          </div>
        </div>
        <div className="flex flex-col mt-20 pt-20 md:pt-32 px-4 md:px-10 mb-20 md:mb-44">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {x.map((e, t) => (
              <Section1 key={t} {...e} />
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-20 md:pt-40">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-0">
              <span className="text-primary">Popular</span>
              {" Posts"}
            </h2>
            <button
              onClick={() => e.push("/blogs/1")}
              className="flex gap-2 text-sm sm:text-base font-medium items-center bg-[#ABD55A] text-black py-2.5 px-6 rounded-full hover:bg-white transition-all duration-300"
            >
              {"View All "}
              <MoveRight size={20} />
            </button>
          </div>
          <div className="flex flex-col lg:flex-row gap-10 mt-10 md:mt-20">
            <div className="w-full lg:w-2/3">
              <Image src="/blogs/banner2.svg" width={700} height={520} alt="Blog" className="w-full h-auto" />
            </div>
            <div className="w-full lg:w-1/3 p-4 md:p-6 rounded-xl">
              <p className="flex gap-4 items-center text-sm font-poppins text-white">
                DEVELOPMENT <span className="text-gray-400 text-xs">05 MARCH 2025</span>
              </p>
              <h2 className="text-xl md:text-3xl font-bold mt-4 md:mt-8 text-white">
                How to make a Game look more attractive with New VR & AI Technology
              </h2>
              <p className="mt-2 md:mt-4 text-sm font-poppins text-white">
                Google has been investing in AI for many years and bringing its benefits to individuals, businesses and
                communities...
              </p>
              <button className="mt-4 mb-2 text-center flex items-center justify-center gap-2 bg-white border border-[#0D1B61] text-sm font-semibold text-[#0D1B61] py-2 px-4 rounded-xl hover:bg-[#0D1B61] hover:text-white transition">
                Read More
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10 mb-20 md:mb-60">
            {g.map((e, t) => (
              <Section1 key={t} {...e} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
