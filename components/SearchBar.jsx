import { TextInput } from "react-native";
import React from "react";

export default function SearchBar({ search, onSearch }) {
  return (
    <TextInput
      placeholder="Search meal..."
      value={search}
      onChangeText={onSearch}
      className="bg-white p-3 rounded-xl mb-4"
    />
  );
}