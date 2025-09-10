import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#bfdbfe", // Light blue background
		position: "relative",
	},
	backgroundPattern: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "#bfdbfe",
		opacity: 0.3,
		// Add dotted pattern using background image or custom drawing
	},
	content: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 32,
		paddingVertical: 48,
		zIndex: 1,
	},
	iconContainer: {
		marginBottom: 48,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		color: "#1f2937",
		marginBottom: 16,
		textAlign: "center",
		lineHeight: 36,
	},
	description: {
		fontSize: 16,
		color: "#4b5563",
		textAlign: "center",
		lineHeight: 24,
		marginBottom: 48,
		paddingHorizontal: 16,
	},
	paginationContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: 48,
	},
	dot: {
		width: 8,
		height: 8,
		borderRadius: 4,
		marginHorizontal: 4,
	},
	activeDot: {
		backgroundColor: "#1e40af", // Dark blue for active dot
	},
	inactiveDot: {
		backgroundColor: "#9ca3af", // Gray for inactive dots
	},
	buttonContainer: {
		width: "100%",
		alignItems: "center",
	},
	button: {
		width: "80%",
		backgroundColor: "#1e40af", // Dark blue button
		paddingVertical: 16,
	},
});
