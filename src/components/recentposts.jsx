
import PostCard from './PostCard'

const posts = [
  {
    id: 1,
    title: "Making a design system from scratch",
    date: "12 Feb 2020",
    tags: "Design, Pattern",
    excerpt: "Building a design system from scratch taught me how to create a structured and consistent visual language for digital products. I worked on defining typography, colors, spacing, components, buttons, inputs, and other reusable elements. The goal was to make the design process more efficient while ensuring consistency across different screens and experiences."
  },
  {
    id: 2,
    title: "Creating pixel perfect icons in Figma",
    date: "12 Feb 2020",
    tags: "Figma, Icon Design",
    excerpt: "Creating pixel-perfect icons is all about precision, consistency, and attention to detail. I explored how to use Figma’s grid, vector tools, alignment features, and boolean operations to create clean, scalable icons. The process helped me understand how small adjustments in spacing, proportions, and stroke weight can make an icon feel polished and visually consistent."
  }
]

function RecentPosts() {
  return (
    <section className="recent-posts">
      <h2>Recent posts</h2>
      <div className="post-list">
        {posts.map(post => (
          <PostCard
            key={post.id}
            title={post.title}
            date={post.date}
            tags={post.tags}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  )
}

export default RecentPosts