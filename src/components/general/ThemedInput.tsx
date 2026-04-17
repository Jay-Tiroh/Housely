import React, { forwardRef } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { TextInput, TextInputProps } from "react-native";

interface ThemedTextInputProps<T extends FieldValues> extends TextInputProps {
  control?: Control<T>;
  name?: Path<T>;
  rules?: RegisterOptions<T>;
}

function ThemedTextInputInner<T extends FieldValues>(
  { control, name, rules, ...otherProps }: ThemedTextInputProps<T>,
  ref: React.ForwardedRef<TextInput>,
) {
  const renderInput = (field?: {
    onChange: (value: string) => void;
    onBlur: () => void;
    value: string;
    ref?: React.Ref<TextInput>;
  }) => {
    return (
      <TextInput
        ref={field?.ref ?? ref}
        {...otherProps}
        value={field ? field.value : otherProps.value}
        onChangeText={(text) => {
          field?.onChange(text);
          otherProps.onChangeText?.(text);
        }}
        onBlur={(e) => {
          field?.onBlur();
          otherProps.onBlur?.(e);
        }}
        onFocus={otherProps.onFocus}
      />
    );
  };

  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field }) => renderInput(field)}
      />
    );
  }

  return renderInput();
}

const ThemedTextInput = forwardRef(ThemedTextInputInner) as <
  T extends FieldValues,
>(
  props: ThemedTextInputProps<T> & { ref?: React.ForwardedRef<TextInput> },
) => React.ReactElement;

export default ThemedTextInput;
