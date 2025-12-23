// to fix zod4 type error
// fork from https://github.com/react-hook-form/resolvers/blob/master/zod/src/zod.ts
import { toNestErrors, validateFieldsNatively } from "@hookform/resolvers";
import {
  FieldError,
  FieldValues,
  Resolver,
  ResolverError,
  ResolverSuccess,
  appendErrors,
} from "react-hook-form";
import * as z3 from "zod/v3";
import * as z4 from "zod/v4/core";

const isZod4Error = (error: any): error is z4.$ZodError => {
  // instanceof is safe in Zod 4 (uses Symbol.hasInstance)
  return error instanceof z4.$ZodError;
};

function parseZod4Issues(
  zodErrors: z4.$ZodIssue[],
  validateAllFieldCriteria: boolean
) {
  const errors: Record<string, FieldError> = {};
  // const _zodErrors = zodErrors as z4.$ZodISsue; //
  for (; zodErrors.length; ) {
    const error = zodErrors[0];
    const { code, message, path } = error;
    const _path = path.join(".");

    if (!errors[_path]) {
      if (error.code === "invalid_union" && error.errors.length > 0) {
        const unionError = error.errors[0][0];

        errors[_path] = {
          message: unionError.message,
          type: unionError.code,
        };
      } else {
        errors[_path] = { message, type: code };
      }
    }

    if (error.code === "invalid_union") {
      error.errors.forEach((unionError) =>
        unionError.forEach((e) =>
          zodErrors.push({ ...e, path: [...error.path, ...e.path] })
        )
      );
    }

    if (validateAllFieldCriteria) {
      const types = errors[_path].types;
      const messages = types && types[error.code];

      errors[_path] = appendErrors(
        _path,
        validateAllFieldCriteria,
        errors,
        code,
        messages
          ? ([] as string[]).concat(messages as string[], error.message)
          : error.message
      ) as FieldError;
    }

    zodErrors.shift();
  }

  return errors;
}

type RawResolverOptions = {
  mode?: "async" | "sync";
  raw: true;
};

// some type magic to make versions pre-3.25.0 still work
type IsUnresolved<T> = PropertyKey extends keyof T ? true : false;
type UnresolvedFallback<T, Fallback> =
  IsUnresolved<typeof z3> extends true ? Fallback : T;
type FallbackIssue = {
  code: string;
  message: string;
  path: (string | number)[];
};

type Zod4ParseParams = UnresolvedFallback<
  z4.ParseContext<z4.$ZodIssue>,
  // fallback if user is on <3.25.0
  {
    readonly error?: (
      iss: FallbackIssue
    ) => null | undefined | string | { message: string };
    readonly reportInput?: boolean;
    readonly jitless?: boolean;
  }
>;

export function zodResolver<
  Input extends FieldValues,
  Context,
  Output,
  T extends z4.$ZodType<Output, Input> = z4.$ZodType<Output, Input>,
>(
  schema: z4.$ZodType<Output, Input>,
  schemaOptions?: Zod4ParseParams | undefined, // already partial
  resolverOptions: RawResolverOptions = {
    mode: 'sync',
    raw: true
  }
): Resolver<z4.input<T>, Context, z4.input<T>> {
  return async (values: Input, _, options) => {
    try {
      const parseFn =
        resolverOptions.mode === "sync" ? z4.parse : z4.parseAsync;
      const data: any = await parseFn(schema, values, schemaOptions);

      options.shouldUseNativeValidation && validateFieldsNatively({}, options);

      return {
        errors: {},
        values: resolverOptions.raw ? Object.assign({}, values) : data,
      } satisfies ResolverSuccess<Output | Input>;
    } catch (error) {
      if (isZod4Error(error)) {
        return {
          values: {},
          errors: toNestErrors(
            parseZod4Issues(
              error.issues,
              !options.shouldUseNativeValidation &&
                options.criteriaMode === "all"
            ),
            options
          ),
        } satisfies ResolverError<Input>;
      }

      throw error;
    }
  };
}
