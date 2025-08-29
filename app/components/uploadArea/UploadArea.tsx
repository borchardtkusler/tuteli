import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import * as DocumentPicker from "expo-document-picker";

type UploadedFile = {
  name: string;
  type: string;
  file: any;
};

type UploadAreaProps = {
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
};

export const UploadArea: React.FC<UploadAreaProps> = ({ files, onFilesChange }) => {
  const handlePick = async () => {
    const result = await DocumentPicker.getDocumentAsync();
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const newFile: UploadedFile = {
        name: asset.name ?? "Arquivo",
        type: asset.mimeType || "",
        file: asset,
      };
      onFilesChange([...files, newFile]);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePick}
      style={{
        borderWidth: 2,
        borderColor: "#aaa",
        borderStyle: "dashed",
        borderRadius: 8,
        padding: 24,
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <Text style={{ fontSize: 32, marginBottom: 8 }}>⬆️</Text>
      <Text style={{ color: "#888" }}>Adicionar arquivo</Text>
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
      <Text style={{ textAlign: "center", color: "#aaa" }}>Nenhum arquivo selecionado</Text>
    }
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

export const UploadAreaWithList: React.FC = () => {
  const [files, setFiles] = React.useState<UploadedFile[]>([]);

  const handleFilesChange = (newFiles: UploadedFile[]) => setFiles(newFiles);

  const handleRemove = (idx: number) => {
    setFiles(files => files.filter((_, i) => i !== idx));
  };

  return (
    <View>
      <UploadArea files={files} onFilesChange={handleFilesChange} />
      <UploadedFileList files={files} onRemove={handleRemove} />
    </View>
  );
};