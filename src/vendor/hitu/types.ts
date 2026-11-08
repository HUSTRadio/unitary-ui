import type * as React from "react";

/** A React SVG asset with the intrinsic dimensions used by HiTu's layer engine. */
export type IllustrationShapeSource = React.ComponentType<React.SVGProps<SVGSVGElement>> & {
  width: number;
  height: number;
};

export interface HituTransform {
  x?: number;
  y?: number;
  rotate?: number;
  scaleX?: number;
  scaleY?: number;
  /** Fraction of the asset width used as the transform origin. */
  originX?: number;
  /** Fraction of the asset height used as the transform origin. */
  originY?: number;
  opacity?: number;
}

export interface IllustrationFrame extends HituTransform {
  frame: number;
  /** Nonlinear cubic Bezier for the outgoing segment; missing/invalid values use the project's smooth curve. */
  cubic?: [number, number, number, number];
}

export interface IllustrationShape extends HituTransform {
  source: IllustrationShapeSource;
  frames?: readonly IllustrationFrame[];
}
