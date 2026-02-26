import { useState } from 'react';
import './Skills.css';

const categoryIcons = {
    'Programming Languages': '💻',
    'Web Development': '🌐',
    'Mobile Development': '📱',
    'AI & Machine Learning': '🤖',
    'Deep Learning': '🧠',
    'Libraries & Frameworks': '📦',
    'Backend & Databases': '🗄️',
    'Tools & Platforms': '🔧',
    'Deployment': '🚀',
};

const categoryColors = [
    'cyan', 'blue', 'purple', 'green', 'cyan', 'blue', 'purple', 'green', 'cyan'
];

export default function Skills({ data }) {
    const [activeCategory, setActiveCategory] = useState(null);
    const skills = data || {};
    const categories = Object.entries(skills);

    return (
        <section id="skills" className="skills">
            <div className="container">
                <p className="section-label">// tech.stack</p>
                <h2 className="section-title">Skills</h2>
                <p className="section-subtitle">My technical toolkit across AI, web, and mobile development.</p>

                <div className="skills__grid">
                    {categories.map(([category, items], idx) => (
                        <div
                            key={category}
                            className={`skills__category card ${activeCategory === idx ? 'skills__category--active' : ''}`}
                            onClick={() => setActiveCategory(activeCategory === idx ? null : idx)}
                        >
                            <div className="skills__cat-header">
                                <span className="skills__cat-icon">
                                    {categoryIcons[category] || '⚡'}
                                </span>
                                <h3 className="skills__cat-name">{category}</h3>
                            </div>

                            <div className="skills__badges">
                                {items.map((skill) => (
                                    <span key={skill} className={`badge badge-${categoryColors[idx % categoryColors.length]}`}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
