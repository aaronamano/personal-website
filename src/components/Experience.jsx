import { experience } from '../data/experience';

export default function Experience() {
    return (
        <div>
            {experience.map((item, index) => (
                <div key={index} className="mb-5">
                    <h3 className="text-normal text-sm mb-1">
                        {item.title} @ {item.organization} 🔹 {item.dateRange}
                    </h3>
                    <p className="text-secondary text-sm">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    );
}
