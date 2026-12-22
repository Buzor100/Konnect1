import React from "react";
import Hero from "@/components/ui/hero";
import InTouch from "@/components/Contact/InTouch";
import Form from "@/components/Home/Form";
import Info from "@/components/Contact/Info";
import Faq from "@/components/Contact/Faq";

export default function Contact() {
  return (
    <div>
      <Hero img={"/Contact.jpg"} opacity={"bg-black/40"}>
        <h1 className="font-extrabold text-5xl">Contact US</h1>
      </Hero>
      <Form />
      <Info />
      <Faq />
    </div>
  );
}
