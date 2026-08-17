function PostCard({title, date, tags, excerpt}) {
    return (
        <div className="post-card">
            <h3>{title}</h3>
            <div className="post-meta">
                <span>{date}</span>
                <span> | </span>
                <span>{tags}</span>
            </div>
            <p>{excerpt}</p>
        </div>
    )
}

export default PostCard