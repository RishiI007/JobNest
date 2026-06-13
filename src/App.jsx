import React from "react";
import Card from "./components/card";
import Head from "./components/head";
import Navbar from "./components/navbar";
const App = () => {
  const jobOpenings = [
    {
      id: 1,
      company: "Amazon",
      posted: "5 Days Ago",
      position: "Cloud Engineer",
      type: "Full Time",
      level: "Senior",
      salary: "₹1,20,000/month",
      location: "New Delhi, India",
      workMode: "On-site",
      logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    },
    {
      id: 2,
      company: "Google",
      posted: "2 Hours Ago",
      position: "Frontend Developer",
      type: "Part Time",
      level: "Fresher",
      salary: "₹85,000/month",
      location: "Bangalore, India",
      workMode: "Hybrid",
      logo: "https://cdn-icons-png.flaticon.com/128/281/281764.png",
    },
    {
      id: 3,
      company: "Microsoft",
      posted: "1 Week Ago",
      position: "Software Engineer",
      type: "Full Time",
      level: "Junior",
      salary: "₹1,10,000/month",
      location: "Hyderabad, India",
      workMode: "Remote",
      logo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
    },
    {
      id: 4,
      company: "Apple",
      posted: "3 Days Ago",
      position: "iOS Developer",
      type: "Full Time",
      level: "Mid Level",
      salary: "₹1,50,000/month",
      location: "Pune, India",
      workMode: "On-site",
      logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    },
    {
      id: 5,
      company: "Meta",
      posted: "12 Hours Ago",
      position: "React Developer",
      type: "Full Time",
      level: "Senior",
      salary: "₹1,80,000/month",
      location: "Gurgaon, India",
      workMode: "Hybrid",
      logo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
    },
    {
      id: 6,
      company: "Netflix",
      posted: "2 Weeks Ago",
      position: "Backend Engineer",
      type: "Full Time",
      level: "Senior",
      salary: "₹2,00,000/month",
      location: "Mumbai, India",
      workMode: "Remote",
      logo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    },
    {
      id: 7,
      company: "Adobe",
      posted: "6 Hours Ago",
      position: "Product Designer",
      type: "Full Time",
      level: "Mid Level",
      salary: "₹1,30,000/month",
      location: "Noida, India",
      workMode: "Hybrid",
      logo: "https://cdn-icons-png.flaticon.com/128/888/888835.png",
    },
    {
      id: 8,
      company: "Oracle",
      posted: "4 Days Ago",
      position: "Java Developer",
      type: "Full Time",
      level: "Fresher",
      salary: "₹75,000/month",
      location: "Chennai, India",
      workMode: "On-site",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSABLfoDpKnHUK5gU6cgq1VTwD3GoLu9KGAkQ&s",
    },
  ];
  return (
    <>
      <div>
        <Head />
      </div>
      <>
        <Navbar />
      </>
      <div className="parent">
        {jobOpenings.map((el) => {
          return <Card key={el.id} {...el} />;
        })}
      </div>
    </>
  );
};

export default App;
