import * as React from "react";
import {StyleSheet, Text} from "react-native";

import {colors} from "./ui/theme";

type Props = {children: React.ReactNode; label: string};
type State = {error: string | null};

/** Shows what failed in place of a widget that throws, as web Perseus does. */
export class ErrorBoundary extends React.Component<Props, State> {
    state: State = {error: null};

    static getDerivedStateFromError(error: unknown): State {
        return {error: error instanceof Error ? error.message : String(error)};
    }

    render() {
        if (this.state.error != null) {
            return (
                <Text style={styles.error}>
                    {`${this.props.label} failed: ${this.state.error}`}
                </Text>
            );
        }
        return this.props.children;
    }
}

const styles = StyleSheet.create({
    error: {color: colors.red, fontSize: 14},
});
