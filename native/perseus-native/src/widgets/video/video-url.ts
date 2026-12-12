const KA_HOST = "https://www.khanacademy.org";
const IS_URL = /^https?:\/\//;
const IS_VIMEO = /vimeo\.com/;

/**
 * The page to embed for a video widget's location, as web Perseus builds
 * it: a URL is used as it is, and anything else is a KA video's slug,
 * played by KA's embed page. A Vimeo URL gets `dnt=1`, so Vimeo sets no
 * tracking cookies.
 *
 * On the web, the host comes from the page's own URL on KA sites; an app
 * has no page URL, so it always uses www.khanacademy.org.
 */
export function getVideoUrl(location: string): string {
    if (IS_URL.test(location)) {
        if (IS_VIMEO.test(location)) {
            return location + (location.includes("?") ? "&" : "?") + "dnt=1";
        }
        return location;
    }
    return (
        `${KA_HOST}/embed_video?slug=${encodeURIComponent(location)}` +
        "&internal_video_only=1"
    );
}
