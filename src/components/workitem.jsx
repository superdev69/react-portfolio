function WorkItems({ image, title, description, year, category }) {
    return (
        <div className= "work-item">
            <img src={image} alt={title} className="work-thumb" />
            <div className ="work-details">
                <h3>{title}</h3>
                <div className="work-meta">
                    <span className="year-badge">{year}</span>
                    <span className="category">{category}</span>
                </div>
                <p>{description}</p>
            </div>
        </div>
    )
}
export default WorkItems