import { FaFacebookF, FaInstagram, FaGithub, FaLinkedinIn, FaTwitter  } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="footer">
            <div className = "social-links">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaGithub /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
            </div>
            <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
        </footer>
    )
}

export default Footer