import { experience } from '../data/experience';

export default function Experience() {
    return (
        <div>
            {experience.map((item, index) => (
                <div key={index} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-3 py-6 first:pt-0 last:pb-0 max-sm:grid-cols-1 max-sm:gap-y-2">
                    <h3 className="min-w-0 text-sm font-normal text-primary leading-7">
                        {item.title}
                        <span className="text-smthe font-normal text-secondary">
                            , {item.organization}
                        </span>
                    </h3>
                    <span className="self-end text-right text-sm text-tertiary leading-relaxed max-sm:text-left">
                        {item.dateRange}
                    </span>
                    <p className="min-w-0 text-sm text-secondary leading-relaxed">
                        {item.description}
                    </p>
                    <span className="text-right text-sm text-tertiary leading-relaxed max-sm:text-left">
                        📍 {item.location || 'Location TBD'}
                    </span>
                </div>
            ))}
        </div>
    );
}
