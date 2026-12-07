import { experience } from '../data/experience';

export default function Experience() {
    return (
        <div>
            {experience.map((item, index) => (
                <div key={index} className="mb-5">
                    <h3 className="text-normal text-sm mb-1">
                        {item.title} @{' '}
                        {item.orgUrl ? (
                            <a
                                href={item.orgUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline underline-offset-4 font-bold"
                            >
                                {item.organization}
                            </a>
                        ) : (
                            item.organization
                        )}
                        {' '}• {item.dateRange}
                    </h3>
                </div>
            ))}
        </div>
    );
}
