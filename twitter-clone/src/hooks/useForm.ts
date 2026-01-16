import { ChangeEvent, FocusEvent, useState } from "react";

type Validator<T> = {
  [K in keyof T]: (value: T[K]) => string | null;
};

type FormErrors<T> = {
  [K in keyof T]: string | null;
};

type Touched<T> = Record<keyof T, boolean>;

function createTouched<T extends object>(values: T): Touched<T> {
  const touched = {} as Record<keyof T, boolean>;
  for (const key in values) {
    touched[key] = false;
  }
  return touched;
}

export function useForm<T extends Record<string, any>>(
  initialValues: T,
  validators: Validator<T>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [touched, setTouched] = useState(() => createTouched(values));

  const errors = {} as FormErrors<T>;

  for (const key of Object.keys(validators) as (keyof T)[]) {
    errors[key] = validators[key](values[key]) ?? null;
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  }

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
  }

  function touchAll() {
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key as keyof T] = true;
      return acc;
    }, {} as Record<keyof T, boolean>);

    setTouched(allTouched);
  }

  function isValid() {
    return !Object.values(errors).some(Boolean);
  }

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    touchAll,
    isValid,
    setValues,
  };
}
