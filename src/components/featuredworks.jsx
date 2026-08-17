// src/components/FeaturedWorks.jsx
import WorkItems from './workitem'

const works = [
  {
    id: 1,
    image: "/works2.jpg",
    title: "Designing Dashboards",
    year: "2020",
    category: "Dashboard",
    description: "A clean and intuitive dashboard designed to present complex data through clear visualizations, structured layouts, and an effortless user experience."
  },
  {
    id: 2,
    image: "/works3.jpg",
    title: "Vibrant Portraits of 2020",
    year: "2018",
    category: "Illustration",
    description: "A collection of expressive digital portraits exploring vibrant colors, creative compositions, and unique visual styles."
  },
  {
    id: 3,
    image: "/works1.jpg",
    title: "36 Days of Malayalam Type",
    year: "2018",
    category: "Typography",
    description: "An exploration of Malayalam typography focused on creating expressive letterforms while balancing cultural identity, readability, and visual appeal."
  }
]

function FeaturedWorks() {
    return (
        <section className= "featured-works">
            <h2>Featured Works</h2>
            {works.map(work => (
                <WorkItems
                    key={work.id}
                    image={work.image}
                    title={work.title}
                    year={work.year}
                    category={work.category}
                    description={work.description}
                />
            ))}
        </section>
    )
}
export default FeaturedWorks