export function Portrait() {
  return (
    <div className="portrait">
      <svg viewBox="0 124 896 896" role="img" aria-label="Shiva Maurya">
        {/* Follow the outline of the original 896 × 1195 portrait so the
            backdrop can respond to the active theme without altering it. */}
        <defs>
          <clipPath id="shiva-silhouette">
            <path
              d="M0 960 Q18 875 59 861 Q141 829 186 818 L244 794 289 774
              Q309 748 329 722 Q304 695 296 656 L287 605
              Q264 602 270 575 L273 570 271 536 Q262 519 263 489
              Q266 477 276 477 L264 435 255 386 252 360 260 341
              Q251 311 268 291 L287 277 303 260 313 249 328 230
              Q333 209 369 205 L395 196 421 190 Q445 181 474 201
              Q506 193 529 215 L551 236 579 257 594 281 601 310
              Q614 327 610 342 L613 363 609 384 606 427 601 475
              Q620 471 607 528 L604 553 Q618 594 593 600
              L585 649 Q575 687 549 720 L570 753 597 781
              Q630 790 681 816 L760 839 849 869 896 955 V1100 H0Z"
            />
          </clipPath>
        </defs>
        <image
          href="/profile1.jpeg"
          width="896"
          height="1195"
          clipPath="url(#shiva-silhouette)"
        />
      </svg>
    </div>
  );
}
