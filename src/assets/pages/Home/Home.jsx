import React from "react";
import Hero from "../../components/Hero/Hero";
import BlogCard from "../../components/BlogCard/BlogCard";
import BlogCard2 from "../../components/BlogCard/BlogCard-2";
import CategoriesSection from "../../components/Categories/CategoriesSection";
import BlogList from "../../components/BlogList/BlogList";
import Form from "../../components/Form/Form";

export default function Home() {
  return (
    <>
      <Hero />
      <BlogCard2 />
      <CategoriesSection />
      <BlogList />
      <Form />
    </>
  );
}
