declare module 'node:test' {
    export type TestContext = unknown;
    export type TestFn = (t: TestContext) => void | Promise<void>;
    export default function test(name: string, fn: TestFn): void;
}

declare module 'node:assert/strict' {
    const assert: {
        equal(actual: unknown, expected: unknown, message?: string): void;
        notEqual(actual: unknown, expected: unknown, message?: string): void;
        ok(value: unknown, message?: string): void;
    };
    export default assert;
}
