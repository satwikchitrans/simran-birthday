/* eslint-disable @typescript-eslint/no-explicit-any */
declare module 'ogl' {
  export class Renderer {
    gl: any;
    constructor(options?: {
      alpha?: boolean;
      antialias?: boolean;
      dpr?: number;
      width?: number;
      height?: number;
      canvas?: HTMLCanvasElement;
      webgl?: number;
      premultipliedAlpha?: boolean;
      preserveDrawingBuffer?: boolean;
      powerPreference?: string;
      autoClear?: boolean;
      depth?: boolean;
      stencil?: boolean;
    });
    setSize(width: number, height: number): void;
    render(options: { scene: any; camera: any }): void;
  }

  export class Camera {
    fov: number;
    aspect: number;
    position: { x: number; y: number; z: number };
    constructor(gl?: any, options?: any);
    perspective(options: { aspect: number; near?: number; far?: number; fov?: number }): void;
  }

  export class Transform {
    position: { x: number; y: number; z: number };
    rotation: { x: number; y: number; z: number };
    scale: { x: number; y: number; z: number; set(x: number, y: number, z: number): void };
    setParent(parent: any): void;
  }

  export class Mesh extends Transform {
    constructor(gl: any, options: { geometry: any; program: any });
    program: Program;
  }

  export class Plane {
    constructor(gl: any, options?: { width?: number; height?: number; widthSegments?: number; heightSegments?: number });
  }

  export class Program {
    uniforms: Record<string, { value: any }>;
    constructor(gl: any, options: {
      vertex: string;
      fragment: string;
      uniforms?: Record<string, { value: any }>;
      transparent?: boolean;
      depthTest?: boolean;
      depthWrite?: boolean;
      cullFace?: any;
    });
  }

  export class Texture {
    image: any;
    constructor(gl: any, options?: {
      generateMipmaps?: boolean;
      image?: any;
      target?: number;
      type?: number;
      format?: number;
      internalFormat?: number;
      wrapS?: number;
      wrapT?: number;
      minFilter?: number;
      magFilter?: number;
      width?: number;
      height?: number;
      flip?: boolean;
      premultiplyAlpha?: boolean;
      unpackAlignment?: number;
      level?: number;
    });
  }
}