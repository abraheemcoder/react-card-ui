import Card from "./components/Card";

const App = () => {
  const cardData = [
    {
      id: 1,
      brandLogo:
        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg",
      companyName: "Google",
      jobPostingTime: "1 day ago",
      jobRole: "Machine Learning Engineer",
      tags: ["Full-time", "Senior"],
      pay: "$180k-280k/year",
      location: "Mountain View, CA",
    },
    {
      id: 2,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      companyName: "Microsoft",
      jobPostingTime: "2 days ago",
      jobRole: "Cloud Network Engineer",
      tags: ["Full-time", "Mid-level"],
      pay: "Not disclosed",
      location: "Hyderabad, India",
    },
    {
      id: 3,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
      companyName: "Amazon",
      jobPostingTime: "3 days ago",
      jobRole: "Backend Software Engineer",
      tags: ["Full-time", "Mid-level"],
      pay: "$140k-220k/year",
      location: "Seattle, WA",
    },
    {
      id: 4,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      jobPostingTime: "5 days ago",
      jobRole: "Cybersecurity Engineer",
      tags: ["Full-time", "Senior"],
      pay: "$160k-240k/year",
      location: "Cupertino, CA",
    },
    {
      id: 5,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg",
      companyName: "NVIDIA",
      jobPostingTime: "1 week ago",
      jobRole: "AI Infrastructure Engineer",
      tags: ["Full-time", "Senior"],
      pay: "$170k-260k/year",
      location: "Santa Clara, CA",
    },
    {
      id: 6,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg",
      companyName: "Meta",
      jobPostingTime: "4 days ago",
      jobRole: "Data Engineer",
      tags: ["Full-time", "Mid-level"],
      pay: "$150k-230k/year",
      location: "Menlo Park, CA",
    },
    {
      id: 7,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg"   ,
      companyName: "Netflix",
      jobPostingTime: "2 days ago",
      jobRole: "Site Reliability Engineer",
      tags: ["Full-time", "Senior"],
      pay: "$200k-500k/year",
      location: "Los Gatos, CA",
    },
    {
      id: 8,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg",
      companyName: "Stripe",
      jobPostingTime: "6 days ago",
      jobRole: "DevOps Engineer",
      tags: ["Full-time", "Mid-level"],
      pay: "$160k-240k/year",
      location: "San Francisco, CA",
    },
    {
      id: 9,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg",
      companyName: "Spotify",
      jobPostingTime: "3 days ago",
      jobRole: "Android Developer",
      tags: ["Full-time", "Mid-level"],
      pay: "$130k-200k/year",
      location: "New York, NY",
    },
    {
      id: 10,
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg",
      companyName: "Adobe",
      jobPostingTime: "1 week ago",
      jobRole: "Product Designer",
      tags: ["Full-time", "Experienced"],
      pay: "$120k-190k/year",
      location: "San Jose, CA",
    },
  ];

  return (
    // Card Section
    <div className="max-w-360 min-h-screen px-2 py-4 bg-[#ececec] flex justify-center gap-5 flex-wrap">
      {cardData.map((e) => {
        return (
          <Card
            brandLogo={e.brandLogo}
            company={e.companyName}
            PostTime={e.jobPostingTime}
            role={e.jobRole}
            tag1={e.tags[0]}
            tag2={e.tags[1]}
            pay={e.pay}
            location={e.location}
          />
        );
      })}
    </div>
  );
};

export default App;
