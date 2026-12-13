import * as React from "react";
import {Text} from "react-native";

import {createThemedStyles} from "./ui/theme";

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
                <ErrorMessage
                    message={`${this.props.label} failed: ${this.state.error}`}
                />
            );
        }
        return this.props.children;
    }
}

function ErrorMessage({message}: {message: string}) {
    const styles = useStyles();
    return <Text style={styles.error}>{message}</Text>;
}

const useStyles = createThemedStyles((colors) => ({
    error: {color: colors.red, fontSize: 14},
}));
