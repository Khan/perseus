/**
 * A version of the `math-input` subrepo's KeypadInput component that adheres to
 * the same API as Perseus's  MathOuput and NumberInput, allowing it to be
 * dropped in as a replacement for those components without any modifications.
 */

import {KeypadContext} from "@khanacademy/keypad-context";
import {KeypadInput} from "@khanacademy/math-input";
import * as React from "react";

import type {Focusable} from "../types";

// The props callers pass to KeypadInput, with its defaultProps optional.
type KeypadInputProps = React.JSX.LibraryManagedAttributes<
    typeof KeypadInput,
    React.ComponentProps<typeof KeypadInput>
>;

type Props = Omit<KeypadInputProps, "value" | "onFocus" | "onBlur"> & {
    // KeypadInput only accepts strings, so we map numbers and null for
    // callers.
    value?: string | number | null;
    onFocus?: () => void;
    onBlur?: () => void;
};

export default class SimpleKeypadInput
    extends React.Component<Props>
    implements Focusable
{
    static contextType = KeypadContext;
    declare context: React.ContextType<typeof KeypadContext>;
    _isMounted = false;
    inputRef = React.createRef<KeypadInput>();

    componentDidMount() {
        // NOTE(scottgrant): This is a hack to remove the deprecated call to
        // this.isMounted() but is still considered an anti-pattern.
        this._isMounted = true;
    }

    componentWillUnmount() {
        this._isMounted = false;
    }

    focus() {
        // The inputRef is a ref to a MathInput, which
        // also controls the keypad state during focus events.
        this.inputRef.current?.focus(this.context.setKeypadActive);
    }

    blur() {
        this.inputRef.current?.blur();
    }

    getValue(): string | number | null | undefined {
        return this.props.value;
    }

    render(): React.ReactNode {
        const _this = this;
        // Intercept the `onFocus` prop, as we need to configure the keypad
        // before continuing with the default focus logic for Perseus inputs.
        // Intercept the `value` prop so as to map `null` to the empty string,
        // as the `KeypadInput` does not support `null` values.
        const {keypadElement, onFocus, value, ...rest} = _this.props;

        return (
            <KeypadInput
                ref={this.inputRef}
                keypadElement={keypadElement}
                onFocus={() => {
                    if (keypadElement) {
                        keypadElement.configure(
                            {
                                keypadType: "FRACTION",
                            },
                            () => {
                                if (_this._isMounted) {
                                    onFocus?.();
                                }
                            },
                        );
                    } else {
                        onFocus?.();
                    }
                }}
                value={value == null ? "" : "" + value}
                {...rest}
            />
        );
    }
}
