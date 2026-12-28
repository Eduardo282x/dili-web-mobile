import {
  useUsersFilterStore,
  useUsersQuery,
  type UserRole,
} from '@dili/shared';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const roleLabels: Record<UserRole, string> = {
  passenger: 'Pasajero',
  driver: 'Conductor',
  admin: 'Administrador',
};

export function UsersScreen() {
  const search = useUsersFilterStore((state) => state.search);
  const role = useUsersFilterStore((state) => state.role);
  const setSearch = useUsersFilterStore((state) => state.setSearch);

  const usersQuery = useUsersQuery({ search, role });

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>D</Text>
        </View>
        <View>
          <Text style={styles.title}>Dili</Text>
          <Text style={styles.subtitle}>Usuarios</Text>
        </View>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar usuarios"
        placeholderTextColor="#94a3b8"
        autoCorrect={false}
        autoCapitalize="none"
        style={styles.input}
      />

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Usuarios registrados</Text>

        {usersQuery.isLoading && (
          <View style={styles.statusRow}>
            <ActivityIndicator color="#0284c7" />
            <Text style={styles.statusText}>Cargando usuarios...</Text>
          </View>
        )}

        {usersQuery.isError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              No se pudieron cargar los usuarios desde la API.
            </Text>
            <Pressable onPress={() => usersQuery.refetch()} style={styles.retryButton}>
              <Text style={styles.retryButtonText}>Reintentar</Text>
            </Pressable>
          </View>
        )}

        {usersQuery.isSuccess && usersQuery.data.length === 0 && (
          <Text style={styles.statusText}>No hay usuarios para mostrar.</Text>
        )}

        {usersQuery.isSuccess &&
          usersQuery.data.map((user) => (
            <View key={user.id} style={styles.userRow}>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>
                  {user.firstName} {user.lastName}
                </Text>
                <Text style={styles.userMeta}>{user.email}</Text>
                <Text style={styles.userMeta}>{user.phone}</Text>
                <Text style={styles.userMeta}>{user.nationalId}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{roleLabels[user.role]}</Text>
              </View>
            </View>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#0284c7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  card: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 14,
    color: '#64748b',
  },
  errorBox: {
    gap: 10,
    borderRadius: 10,
    backgroundColor: '#fffbeb',
    padding: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#92400e',
  },
  retryButton: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    backgroundColor: '#0284c7',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 12,
  },
  userInfo: {
    flex: 1,
    gap: 2,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  userMeta: {
    fontSize: 12,
    color: '#64748b',
  },
  badge: {
    borderRadius: 999,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#334155',
  },
});
