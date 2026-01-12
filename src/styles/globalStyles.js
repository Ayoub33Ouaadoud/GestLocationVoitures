import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // ===========================
  // CONTAINER PRINCIPAL
  // ===========================
  screen: {
    flex: 1,
    backgroundColor: '#f4f6f8', // fond clair neutre
    padding: 20,
    justifyContent: 'center',
  },

  // ===========================
  // TITRES
  // ===========================
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 30,
    color: '#34495e',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 20,
    color: '#2c3e50',
  },

  // ===========================
  // INPUTS / CHAMPS
  // ===========================
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  // ===========================
  // BOUTONS
  // ===========================
  button: {
    backgroundColor: '#3498db', // bleu principal
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 8,
    shadowColor: '#3498db',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // ===========================
  // LIENS
  // ===========================
  link: {
    color: '#3498db',
    textAlign: 'center',
    marginTop: 10,
    textDecorationLine: 'underline',
  },

  // ===========================
  // LISTES
  // ===========================
  listContainer: {
    flex: 1,
    marginTop: 10,
  },

  listItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  listItemText: {
    fontSize: 16,
    color: '#2c3e50',
  },

  listItemButtons: {
    flexDirection: 'row',
    gap: 8,
  },

  editButton: {
    backgroundColor: '#f1c40f',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  buttonSmallText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  // ===========================
  // FORM ROWS (DEUX COLONNES)
  // ===========================
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  col: {
    flex: 1,
    marginHorizontal: 5,
  },

  // ===========================
  // TEXT AREA / COMMENTAIRES
  // ===========================
  textarea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  // ===========================
  // MESSAGES / ALERTES
  // ===========================
  messageSuccess: {
    color: '#27ae60',
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },

  messageError: {
    color: '#e74c3c',
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
});

export default styles;
