import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <span className="eyebrow">Error 404</span>
        <h1 className="page-hero__title">This page seems to have been planed away.</h1>
        <p className="page-hero__text">
          The page you are looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn--dark">
          Back to Home <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
