import type {APIOptions} from "@khanacademy/perseus";

export type WidgetEditorProps<TOptions> = {
    options: TOptions;
    static?: boolean;
    onChange: (options: TOptions) => void;
    // TODO(LEMS-4681): Rethink how APIOptions work in the editors:
    //  - This prop type should be APIOptionsWithDefaults, and should be
    //    required.
    //  - WidgetEditorContainer should merge in ApiOptions.defaults, e.g.
    //    `{...ApiOptions.defaults, ...this.props.apiOptions}`, ensuring all
    //    options are present.
    //  - Tests for widget editors should always pass apiOptions, using
    //    `ApiOptions.defaults` if no values need to be customized.
    //  - There should be no unnecessary defaults or `apiOptions?.` property
    //    access in editors.
    apiOptions?: APIOptions;
};

/**
 * @deprecated - DeprecatedWidgetEditorProps will be replaced by
 * WidgetEditorProps. See widget-editors-with-options-spread.ts for the
 * migration status.
 */
export type DeprecatedWidgetEditorProps<TOptions> = TOptions &
    Omit<WidgetEditorProps<TOptions>, "options">;
