const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Submit Report",
        description: "Prepare and submit the monthly performance report.",
        date: "2025-09-20",
        category: "Reporting",
      },
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Attend Meeting",
        description: "Participate in the quarterly planning meeting.",
        date: "2025-09-15",
        category: "Meetings",
      },
      {
        newTask: false,
        completed: false,
        failed: true,
        title: "Fix Bugs",
        description: "Resolve bugs reported in the user feedback form.",
        date: "2025-09-10",
        category: "Development",
      },
    ],
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Client Presentation",
        description: "Prepare slides and present the new product strategy.",
        date: "2025-09-22",
        category: "Presentation",
      },
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Market Research",
        description: "Research competitors and industry trends.",
        date: "2025-09-14",
        category: "Research",
      },
      {
        newTask: false,
        completed: false,
        failed: true,
        title: "Update Website",
        description: "Refresh homepage with new layout and content.",
        date: "2025-09-08",
        category: "Web",
      },
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Write Blog",
        description: "Publish a blog post about company culture.",
        date: "2025-09-25",
        category: "Content",
      },
    ],
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Database Backup",
        description: "Ensure backup is completed and stored securely.",
        date: "2025-09-12",
        category: "IT",
      },
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Server Maintenance",
        description: "Perform routine checks on servers.",
        date: "2025-09-23",
        category: "Maintenance",
      },
      {
        newTask: false,
        completed: false,
        failed: true,
        title: "System Upgrade",
        description: "Upgrade internal systems to latest version.",
        date: "2025-09-18",
        category: "IT",
      },
    ],
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Team Training",
        description: "Conduct onboarding training for new hires.",
        date: "2025-09-24",
        category: "Training",
      },
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Policy Review",
        description: "Review and update HR policies.",
        date: "2025-09-15",
        category: "HR",
      },
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Organize Workshop",
        description: "Arrange logistics for leadership workshop.",
        date: "2025-09-17",
        category: "Events",
      },
      {
        newTask: false,
        completed: false,
        failed: true,
        title: "Staff Feedback",
        description: "Collect and analyze employee feedback forms.",
        date: "2025-09-09",
        category: "HR",
      },
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare Report",
        description: "Draft quarterly employee satisfaction report.",
        date: "2025-09-26",
        category: "Reporting",
      },
    ],
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Social Media Campaign",
        description: "Launch campaign for new product line.",
        date: "2025-09-20",
        category: "Marketing",
      },
      {
        newTask: false,
        completed: false,
        failed: true,
        title: "Design Ad",
        description: "Create advertisement for online platforms.",
        date: "2025-09-10",
        category: "Design",
      },
      {
        newTask: false,
        completed: true,
        failed: false,
        title: "Customer Survey",
        description: "Conduct and analyze post-purchase surveys.",
        date: "2025-09-16",
        category: "Support",
      },
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Update Brand Guide",
        description: "Revise visual branding guidelines.",
        date: "2025-09-23",
        category: "Branding",
      },
      {
        newTask: true,
        completed: false,
        failed: false,
        title: "Edit Video",
        description: "Edit promotional video for campaign.",
        date: "2025-09-27",
        category: "Media",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStroage = (employees, admin) => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStroage = () => {
  const employees = JSON.parse(localStorage.getItem("employees")) || []
  const admin = JSON.parse(localStorage.getItem("admin")) || null
  return { employees, admin };
};
