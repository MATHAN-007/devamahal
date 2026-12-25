import { useState } from 'react';
import './SmartImage.css';

export default function SmartImage({
  src,
  alt,
  label,
  tone = 'burgundy',
  aspectRatio = '4 / 3',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  highPriority = false,
  width,
  height,
  showSlotPrefix = true,
  overlayCaption,
  objectPosition = 'center center',
}) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  const setPriorityAttr = (node) => {
    if (node && highPriority) {
      node.setAttribute('fetchpriority', 'high');
    }
  };

  return (
    <div
      className={`smart-image smart-image--${tone} ${className}`.trim()}
      style={{ aspectRatio }}
    >
      {!showPlaceholder ? (
        <img
          ref={setPriorityAttr}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={highPriority ? 'eager' : loading}
          decoding="async"
          className={`smart-image__img ${imgClassName}`.trim()}
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className={`smart-image__placeholder smart-image__placeholder--${tone}`}
          role="img"
          aria-label={alt || label}
        >
          <span className="smart-image__slot-label">
            {showSlotPrefix ? `Photo slot: ${label}` : label}
          </span>
        </div>
      )}

      {!showPlaceholder && overlayCaption && (
        <span className="smart-image__caption">{overlayCaption}</span>
      )}
    </div>
  );
}
