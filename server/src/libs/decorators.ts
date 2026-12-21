import { trace as otelTrace, type Span } from '@opentelemetry/api'

const tracer = otelTrace.getTracer("tracer-decorator")

/**
 * Decorator to trace a method call
 */
export function trace<This, Args extends Array<unknown>, Return>() {
	return function(
		target: (this: This, ...args: Args) => Return,
		ctx: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
	) {

		return function(this: This, ...args: Args): Return {
			return traceCall(ctx.name as string, () => target.call(this, ...args))
		}
	}
}

export function traceCall<Return>(name: string, call: () => Return): Return {
	return tracer.startActiveSpan(name, (span: Span) => {
		try {
			const res = call()

			if (res instanceof Promise) {
				res.finally(() => span.end())
			}

			return res
		} finally {
			span.end()
		}

	})
}
