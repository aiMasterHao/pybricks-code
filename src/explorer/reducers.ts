// SPDX-License-Identifier: MIT
// Copyright (c) 2022-2023 The Pybricks Authors

import { Reducer, combineReducers } from 'redux';
import { UUID } from '../fileStorage';
import { explorerDidFocusFile, explorerDeleteFile } from './actions';

import deleteFileAlert from './deleteFileAlert/reducers';
import duplicateFileDialog from './duplicateFileDialog/reducers';
import newFileWizard from './newFileWizard/reducers';
import renameFileDialog from './renameFileDialog/reducers';
import renameImportDialog from './renameImportDialog/reducers';
import replaceImportDialog from './replaceImportDialog/reducers';

const focusedFileUuid: Reducer<UUID | null> = (state = null, action) => {
    if (explorerDidFocusFile.matches(action)) {
        return action.uuid;
    }

    if (explorerDeleteFile.matches(action) && action.uuid === state) {
        return null;
    }

    return state;
};

export default combineReducers({
    focusedFileUuid,
    duplicateFileDialog,
    deleteFileAlert,
    newFileWizard,
    renameFileDialog,
    renameImportDialog,
    replaceImportDialog,
});
