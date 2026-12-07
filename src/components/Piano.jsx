import { pianoVideos } from '../data/piano';

export default function Piano() {
  return (
    <>
      <div className="space-y-4">
        {[...pianoVideos].sort((a, b) => b.year - a.year).map((video, index) => (
          <div key={index}>
            <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 text-md hover:underline underline-offset-4 font-medium">{video.title}</a>
            {video.year && <span className="text-sm text-tertiary ml-2">({video.year})</span>}
          </div>
        ))}
      </div>
    </>
    );
}
