import React from "react";
import { FilePlus } from "lucide-react-native";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import { View, Text, TouchableOpacity, FlatList } from "react-native";

type UploadedFile = {
	name: string;
	type: string;
	file: any;
	base64?: string; // Novo campo para armazenar os dados em base64
};

type UploadAreaProps = {
	files: UploadedFile[];
	onFilesChange: (files: UploadedFile[]) => void;
};

export const UploadArea: React.FC<UploadAreaProps> = ({ files, onFilesChange }) => {
	const handlePick = async () => {
		const result = await DocumentPicker.getDocumentAsync({
			copyToCacheDirectory: true, // Importante para garantir que o arquivo possa ser lido pelo FileSystem
		});
		if (!result.canceled && result.assets && result.assets.length > 0) {
			const asset = result.assets[0];
			try {
				// Ler o arquivo como base64
				const base64Data = await FileSystem.readAsStringAsync(asset.uri, {
					encoding: FileSystem.EncodingType.Base64,
				});
				
				const newFile: UploadedFile = {
					name: asset.name ?? "Arquivo",
					type: asset.mimeType || "",
					file: asset,
					base64: base64Data, // Armazenar os dados em base64
				};
				onFilesChange([...files, newFile]);
			} catch (error) {
				console.error("Erro ao ler o arquivo como base64:", error);
				// Caso ocorra um erro, ainda adiciona o arquivo sem o base64
				const newFile: UploadedFile = {
					name: asset.name ?? "Arquivo",
					type: asset.mimeType || "",
					file: asset,
				};
				onFilesChange([...files, newFile]);
			}
		}
	};

	return (
		<TouchableOpacity
			onPress={handlePick}
			style={{
				alignItems: "center",
				justifyContent: "center",
				paddingVertical: 24,
				paddingHorizontal: 16,
			}}
			activeOpacity={0.7}
		>
			<FilePlus color="#888" size={40} />
			<Text style={{ color: "#888", marginTop: 8 }}>Adicionar Arquivo</Text>
		</TouchableOpacity>
	);
};

type UploadedFileListProps = {
	files: UploadedFile[];
	onRemove: (index: number) => void;
};

export const UploadedFileList: React.FC<UploadedFileListProps> = ({ files, onRemove }) => (
	<FlatList
		data={files}
		keyExtractor={(item, idx) => item.name + idx}
		renderItem={({ item, index }) => (
			<UploadedFileItem file={item} onRemove={() => onRemove(index)} />
		)}
		ListEmptyComponent={
			<Text style={{ textAlign: "center", color: "#aaa", marginVertical: 8 }}>
				Nenhum arquivo selecionado
			</Text>
		}
		style={{ maxHeight: 200 }}
	/>
);

type UploadedFileItemProps = {
	file: UploadedFile;
	onRemove: () => void;
};

function getFileIcon(type: string, name: string) {
	if (type.includes("pdf") || name.endsWith(".pdf")) return "📄";
	if (type.includes("image") || /\.(png|jpg|jpeg|gif)$/i.test(name)) return "🖼️";
	if (type.includes("word") || name.endsWith(".docx")) return "📝";
	if (type.includes("excel") || name.endsWith(".xlsx")) return "📊";
	return "📁";
}

export const UploadedFileItem: React.FC<UploadedFileItemProps> = ({ file, onRemove }) => (
	<View
		style={{
			flexDirection: "row",
			alignItems: "center",
			paddingVertical: 8,
			borderBottomWidth: 1,
			borderBottomColor: "#eee",
			paddingHorizontal: 8,
		}}
	>
		<Text style={{ fontSize: 24, marginRight: 12 }}>{getFileIcon(file.type, file.name)}</Text>
		<Text style={{ flex: 1 }}>{file.name}</Text>
		<TouchableOpacity onPress={onRemove}>
			<Text style={{ color: "red", fontSize: 20, marginLeft: 8 }}>❌</Text>
		</TouchableOpacity>
	</View>
);

export const UploadAreaWithList: React.FC<{
	style?: any;
	maxHeight?: number;
	files?: UploadedFile[];
	onFilesChange?: (files: UploadedFile[]) => void;
}> = ({ style, maxHeight = 320, files: externalFiles, onFilesChange: externalOnFilesChange }) => {
	const [internalFiles, setInternalFiles] = React.useState<UploadedFile[]>([]);

	const files = externalFiles ?? internalFiles;
	const setFiles = externalOnFilesChange ?? setInternalFiles;

	const handleFilesChange = (newFiles: UploadedFile[]) => setFiles(newFiles);

	const handleRemove = (idx: number) => {
		setFiles(files.filter((_, i) => i !== idx));
	};

	return (
		<View
			style={[
				{
					borderWidth: 2,
					borderColor: "#aaa",
					borderStyle: "dashed",
					borderRadius: 12,
					padding: 0,
					margin: 16,
					backgroundColor: "transparent",
					minHeight: 120,
					maxHeight: 320,
					flexGrow: 1,
					overflow: "hidden",
				},
				style,
			]}
		>
			<UploadArea files={files} onFilesChange={handleFilesChange} />
			<UploadedFileList files={files} onRemove={handleRemove} />
		</View>
	);
};

// Export the UploadedFile type for use in other components
export type { UploadedFile };
