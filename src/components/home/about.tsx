import { home_page_data } from "@/data/home";

const About = () => {
  return (
    <div className="about-me text-muted-foreground flex flex-col gap-4">
      <p>{home_page_data.bio}</p>
    </div>
  );
};

export default About;
