import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ListRenderItem,
  Image,
} from 'react-native';

interface RepositoryItem {
  id: string;
  title: string;
  description: string;
  language: string;
  stars: number;
  isFavorite: boolean;
}

const FavoritePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('全部');

  const tags = ['全部', 'JavaScript', 'TypeScript', 'Python', 'Java'];

  const [data, setData] = useState<RepositoryItem[]>([
    { id: '1', title: 'facebook/react', description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces.', language: 'JavaScript', stars: 220000, isFavorite: true },
    { id: '2', title: 'microsoft/TypeScript', description: 'TypeScript is a superset of JavaScript that compiles to clean JavaScript output.', language: 'TypeScript', stars: 95000, isFavorite: false },
    { id: '3', title: 'vuejs/vue', description: '一个渐进式的 JavaScript 框架，用于构建用户界面。', language: 'JavaScript', stars: 180000, isFavorite: true },
  ]);

  const renderTag = ({ item }: {item: string}) => (
    <TouchableOpacity
      style={[
        styles.tag,
        selectedTag === item ? styles.selectedTag : null,
      ]}
      onPress={() => setSelectedTag(item)}
    >
      <Text style={selectedTag === item ? styles.selectedTagText : styles.tagText}>{item}</Text>
    </TouchableOpacity>
  );

  const toggleFavorite = (id: string) => {
    setData(data.map(item => 
      item.id === id ? {...item, isFavorite: !item.isFavorite} : item
    ));
  };

  const renderItem = ({ item }: {item: RepositoryItem}) => (
    <View style={styles.item}>
      <View style={styles.itemLeft}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{item.title}</Text>
        </View>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <View style={styles.itemFooter}>
          <Image source={require('./images/code.png')} style={styles.itemCode} />
          <Text style={styles.itemLanguage}>{item.language}</Text>
          <Text style={styles.itemStars}>★ {item.stars}</Text>
        </View>
      </View>
      <View style={styles.itemRight}>
        <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
          <Image 
            source={require('./images/star.png')} 
            style={[
              styles.favoriteIcon,
              item.isFavorite ? styles.favoriteIconActive : null
            ]} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>收藏</Text>
      <View style={styles.searchContainer}>
        <Image 
          source={require('./images/search.png')}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="搜索收藏内容"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <FlatList
        data={tags}
        renderItem={renderTag}
        keyExtractor={(item) => item}
        horizontal
        contentContainerStyle={styles.tagsContainer}
      />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#F9FAFB',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 40, // 增加左侧padding使图标与文字间距更大
    paddingRight: 10,
  },
  searchIcon: {
    position: 'absolute',
    left: 15,
    width: 16,
    height: 16,
    zIndex: 1,
  },
  tagsContainer: {
    height: 32,
    fontSize: 12,
    marginBottom: 10,
    minHeight: 32,
    paddingVertical: 5,
  },
  tag: {
    marginRight: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    height: 32,
    lineHeight: 32,
    backgroundColor: '#f0f0f0',
  },
  selectedTag: {
    backgroundColor: '#007bff',
  },
  tagText: {
    color: '#000',
  },
  selectedTagText: {
    color: '#fff',
  },
  item: {
    display: 'flex',
    flexWrap: 'nowrap',
    flexDirection: 'row',
    marginTop: 5,
    marginBottom: 10,
    padding: 10,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  itemLeft: {
    width: '90%',
  },
  itemRight: {
    display: 'flex',
    height: '100%',
    paddingLeft: 10,
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemDescription: {
    marginVertical: 5,
    color: '#666',
  },
  itemFooter: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
  },
  itemCode: {
    width: 18,
    height: 12,
    marginRight: 5,
  },
  itemLanguage: {
    color: '#999',
  },
  itemStars: {
    color: '#999',
    marginLeft: 5,
    fontSize: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 24, // 确保标题区域有足够高度
  },
  favoriteIcon: {
    width: 16,
    height: 16,
    tintColor: '#ccc',
  },
  favoriteIconActive: {
    tintColor: '#ff0000',
  },
});

export default FavoritePage;