/**
 * Reusable media block for hosted MP4s or optional YouTube embeds.
 * Renders nothing when no playable source is configured — avoids empty players.
 */
export function hasPlayableVideo({ src, youtubeId } = {}) {
  return Boolean((src && String(src).trim()) || (youtubeId && String(youtubeId).trim()))
}

export default function VideoDemo({
  src = '',
  poster = '',
  youtubeId = '',
  title = 'Video demonstration',
  caption = '',
  externalUrl = '',
  className = '',
}) {
  if (!hasPlayableVideo({ src, youtubeId })) {
    return null
  }

  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl bg-navy-900 shadow-sm ring-1 ring-slate-200/80">
        {youtubeId ? (
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ) : (
          <video
            className="mx-auto aspect-[9/16] max-h-[36rem] w-full max-w-md bg-black object-contain"
            controls
            playsInline
            preload="metadata"
            poster={poster || undefined}
            title={title}
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
      {(caption || externalUrl) && (
        <figcaption className="mt-3 text-sm leading-relaxed text-navy-600">
          {caption}
          {externalUrl ? (
            <>
              {' '}
              <a
                href={externalUrl}
                className="font-medium text-accent underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open original
              </a>
              .
            </>
          ) : null}
        </figcaption>
      )}
    </figure>
  )
}
