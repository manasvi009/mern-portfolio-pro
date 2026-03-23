export const collectionConfig = {
  projects: {
    title: "Projects",
    folder: "projects",
    fields: [
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "category", label: "Category" },
      { name: "description", label: "Short Description", type: "textarea" },
      { name: "longDescription", label: "Long Description", type: "textarea" },
      { name: "techStack", label: "Tech Stack (comma separated)" },
      { name: "githubUrl", label: "GitHub URL" },
      { name: "liveUrl", label: "Live URL" },
      { name: "imageUrl", label: "Project Image URL", type: "fileUrl" },
      { name: "metrics", label: "Metrics (comma separated)" },
      { name: "featured", label: "Featured", type: "checkbox" }
    ]
  },
  skills: {
    title: "Skills",
    folder: "projects",
    fields: [
      { name: "name", label: "Skill" },
      { name: "category", label: "Category" },
      { name: "level", label: "Level", type: "number" },
      { name: "icon", label: "Lucide Icon Name" },
      { name: "accent", label: "Gradient Classes" },
      { name: "order", label: "Order", type: "number" }
    ]
  },
  certificates: {
    title: "Certificates",
    folder: "certificates",
    fields: [
      { name: "title", label: "Title" },
      { name: "provider", label: "Provider" },
      { name: "issueDate", label: "Issue Date" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "credentialUrl", label: "Credential URL" },
      { name: "imageUrl", label: "Certificate Image URL", type: "fileUrl" }
    ]
  },
  timeline: {
    title: "Timeline",
    folder: "projects",
    fields: [
      { name: "type", label: "Type" },
      { name: "title", label: "Title" },
      { name: "organization", label: "Organization" },
      { name: "duration", label: "Duration" },
      { name: "location", label: "Location" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "order", label: "Order", type: "number" }
    ]
  },
  testimonials: {
    title: "Testimonials",
    folder: "profiles",
    fields: [
      { name: "name", label: "Name" },
      { name: "role", label: "Role" },
      { name: "company", label: "Company" },
      { name: "quote", label: "Quote", type: "textarea" },
      { name: "avatarUrl", label: "Avatar URL", type: "fileUrl" },
      { name: "rating", label: "Rating", type: "number" }
    ]
  },
  blogPosts: {
    title: "BlogPosts",
    folder: "certificates",
    fields: [
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "category", label: "Category" },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "coverImage", label: "Cover Image URL", type: "fileUrl" },
      { name: "readTime", label: "Read Time" },
      { name: "publishedAt", label: "Published At" },
      { name: "articleUrl", label: "Article URL" }
    ]
  }
};
