import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export interface Activity {
	name: string;
	value: number;
}

export interface AppState {
	presetActivities: Activity[];
	dailySpoons: number;
	spoonsPerDay: Record<string, number>;
}

export interface AppActions { }

export type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>()(
	persist(immer((set) => ({
		dailySpoons: 24,
		history: [],
		presetActivities: [
			{ name: "🧑‍🍳 Cook Meal", value: -4 },
			{ name: "🚿 Shower", value: -3 },
			{ name: "😴 Quick Rest", value: 3 },
			{ name: "🍎 Small Snack", value: 2 },
		],
		spoonsPerDay: {},
	})), {
		name: "spoons:data",
	})
);
