DROP TABLE `difficulties`;--> statement-breakpoint
DROP TABLE `difficulties_to_prompts`;--> statement-breakpoint
DROP TABLE `difficulties_to_users`;--> statement-breakpoint
DROP TABLE `prompts`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`learning_style` integer,
	`difficulties` text DEFAULT '[]'
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "name", "learning_style", "difficulties") SELECT "id", "name", "learning_style", "difficulties" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
PRAGMA foreign_keys=ON;