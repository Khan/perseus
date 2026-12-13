# Maestro flows

One flow per behaviour scenario in `native/samples/src/scenarios.ts`. Each
flow opens the scenario's item in the demo app in Expo Go, does what the
scenario does through the real UI with real taps, presses Check, and
checks the score web Perseus gave the same scenario.

The flows are generated: don't edit them by hand. After changing a
scenario or a widget's testIDs, rewrite them from `native/perseus-native`
with:

    UPDATE_NATIVE_FIXTURES=1 pnpm exec jest maestro-flows

`flows/SKIPPED.md` lists the scenarios with no flow and why. Graph drags
are left out because a Maestro swipe ends at a point on the screen, and
where a graph sits on the screen depends on the phone.

## Running them

1. Install the Maestro CLI (https://docs.maestro.dev) and start an iOS
   simulator or Android emulator with Expo Go installed.
2. Start the demo: `cd native/demo && pnpm start`. Note the `exp://`
   address it prints.
3. Run the flows with that address:

       maestro test -e APP_URL=exp://192.168.1.10:8081 native/demo/maestro/flows

To look at the screen's elements while fixing a flow, use `maestro studio`.

## Not yet run

These flows were written without a device to run them on, so expect a
first round of fixes. The likeliest:

- `inputText` in the expression flows. math-blocks' MathInput may not take
  typed text from Maestro; if not, the flows should tap keypad keys
  instead.
- Number line taps assume the line is about 340 points wide. A tap's place
  is a percentage of the line's width, so a phone much wider or narrower
  may land a step off.
- `openLink` with Expo Go's `/--/` path, on iOS, may ask to open the link
  in Expo Go first.
