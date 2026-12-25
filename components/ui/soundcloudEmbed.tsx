import { ReactElement } from "react";

interface SoundcloudProps {
  embedURL: string;
}

/**
 * An `<iframe>` dedicated to a SoundCloud playlist of some of my music.
 * @param embedURL The URL to the SoundCloud embedding
 * @returns An `<iframe>` dedicated to a SoundCloud playlist of some of my music.
 */
export default function SoundcloudEmbed({ embedURL }: SoundcloudProps): ReactElement {
  return (
    <iframe
      data-testid="soundcloud-iframe"
      id="soundcloud-iframe"
      width="100%"
      height="370"
      allow="autoplay"
      src={embedURL}
    ></iframe>
  );
}
