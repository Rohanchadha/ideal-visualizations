import React from 'react';
import { Link } from 'react-router-dom';
import { POST_BY_SLUG } from '../content/blog';

// Link to another blog post that degrades to plain text while the target is a
// draft or still scheduled, so posts written in advance never link to a 404.
export default function PostLink({ slug, hash = '', children }) {
    const post = POST_BY_SLUG[slug];
    if (!post || post.draft) return <>{children}</>;
    return <Link to={`/blog/${slug}${hash}`}>{children}</Link>;
}
